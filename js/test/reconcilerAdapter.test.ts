import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import {
  DefaultEventPriority,
  DiscreteEventPriority,
  NoEventPriority,
} from "../src/reconcilerAdapter";

// ARCH-14: react-reconciler internals are not a stable public renderer API,
// and the typings (@types/react-reconciler) described a different contract
// than the runtime for several releases. @types 0.34.1 fixed the lane
// constants and dropped the phantom `flushSync`, and its reworked HostConfig
// has not been re-measured yet (see docs/reconciler-version-matrix.md). The whole mitigation is ONE adapter file + exact pinned
// versions + the tested matrix. These tests are the upgrade fixtures: they
// fail the moment either half of that story drifts.

const srcDir = join(__dirname, "..", "src");
const ADAPTER = "reconcilerAdapter.ts";
/** Any import/require specifier of the package or its subpaths. */
const RECONCILER_SPECIFIER = /["']react-reconciler(?:\/[^"']*)?["']/;

describe("ARCH-14: the adapter is the only reconciler boundary", () => {
  it("no src module besides the adapter mentions react-reconciler", () => {
    const offenders = readdirSync(srcDir, { recursive: true })
      .map(String)
      .filter((file) => /\.tsx?$/.test(file) && !file.endsWith(ADAPTER))
      .flatMap((file) =>
        readFileSync(join(srcDir, file), "utf8")
          .split("\n")
          .map((line, i) => [`${file}:${i + 1}`, line] as const)
          .filter(([, line]) => RECONCILER_SPECIFIER.test(line)),
      );
    expect(
      offenders,
      `only src/${ADAPTER} may import react-reconciler — everything else ` +
        `consumes its typed surface (ARCH-14). Offending lines:\n` +
        offenders.map(([at, l]) => `  ${at}: ${l.trim()}`).join("\n"),
    ).toEqual([]);
  });

  it("the tested version matrix row is what is actually installed", () => {
    // Exact pins are load-bearing: the adapter's single unsafe cast asserts
    // a contract verified against react-reconciler@0.34.0 specifically. A
    // bump must go through the upgrade procedure in
    // docs/reconciler-version-matrix.md (and add a row), not slide through
    // a range.
    const pkg = JSON.parse(
      readFileSync(join(__dirname, "..", "package.json"), "utf8"),
    ) as {
      dependencies: Record<string, string>;
      devDependencies: Record<string, string>;
      peerDependencies: Record<string, string>;
    };
    expect(pkg.peerDependencies["react-reconciler"]).toBe("0.34.0");
    expect(pkg.devDependencies["react-reconciler"]).toBe("0.34.0");
    expect(pkg.peerDependencies.react).toBe("^19.3.0");
    expect(pkg.dependencies["@types/react-reconciler"]).toBe("^0.34.0");
    // The react DEV floor is part of the row too, and it used to be the one
    // pin nothing here asserted: raising it above what app/ and the examples
    // install fragments the workspace into two react copies (a non-booting
    // watch bundle), and it silently outdates the matrix's "in lockfile"
    // parenthetical. Move it only together with those consumers and the row.
    expect(pkg.devDependencies.react).toBe("^19.3.0");
  });

  it("the runtime still has no `flushSync`, and the adapter never calls it", () => {
    // The typings declared flushSync(): void / flushSync<R>(fn) from 0.32
    // through 0.33, but no build defines it: the runtime member is
    // flushSyncFromReconciler. @types 0.34.1 dropped the phantom, but the
    // factory cast would still hide a call to it, which throws "flushSync
    // is not a function" on the watch. This test fails if upstream ever
    // adds the member (delete the caveat and use it) or if the adapter
    // starts calling it (use flushSyncFromReconciler instead).
    const runtime = readFileSync(
      join(
        __dirname,
        "..",
        "node_modules",
        "react-reconciler",
        "cjs",
        "react-reconciler.production.js",
      ),
      "utf8",
    );
    expect(/\bflushSync\b(?!From|Work)/.test(runtime)).toBe(false);
    const adapter = readFileSync(join(srcDir, ADAPTER), "utf8");
    expect(/reconciler\.flushSync\b(?!From|Work)/.test(adapter)).toBe(false);
  });

  it("re-exported priority constants carry the 0.34 runtime values", () => {
    // Pinned to the RUNTIME's lane values, not to the typings: 0.32 and
    // 0.33 typings shipped wrong literals (Discrete 1, Default 16), and
    // @types 0.34.1 now matches the runtime. A
    // failure here means the installed reconciler changed its lane
    // encoding: re-verify the adapter per the version-matrix procedure.
    expect(NoEventPriority).toBe(0);
    expect(DiscreteEventPriority).toBe(2);
    expect(DefaultEventPriority).toBe(32);
  });
});
