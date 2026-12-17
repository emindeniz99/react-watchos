import {
  Fragment,
  type FragmentInstance,
  startTransition,
  useState,
  ViewTransition,
} from "react";
import { describe, expect, it, vi } from "vitest";
import { MemoryHost, Text, VStack, WatchRoot } from "../src/index";

// React 19.3 (react-reconciler 0.34) turned on two features that call new
// host-config members: <ViewTransition> and refs on <Fragment>. The watch
// has no view-transition engine and no fragment instances, so these pin the
// fallbacks in renderer.ts: a view transition commits like any other update,
// and a fragment ref fails with a message that says what to do instead.

describe("React 19.3 host features", () => {
  it("renders the children of <ViewTransition> as if it were not there", () => {
    const host = new MemoryHost();
    new WatchRoot(host).render(
      <VStack>
        <ViewTransition>
          <Text>inside</Text>
        </ViewTransition>
      </VStack>,
    );
    const root = host.lastCommit?.root;
    expect(root?.type).toBe("VStack");
    expect(root?.children.map((c) => c.props.text)).toEqual(["inside"]);
  });

  it("commits a transition update under <ViewTransition>", async () => {
    // A transition update with a <ViewTransition> in the tree is the path
    // that calls startViewTransition. The renderer runs the commit steps
    // directly and returns null, so the update must still land.
    const host = new MemoryHost();
    let setLabel: (label: string) => void = () => {};
    function App() {
      const [label, set] = useState("before");
      setLabel = set;
      return (
        <ViewTransition>
          <Text>{label}</Text>
        </ViewTransition>
      );
    }
    new WatchRoot(host).render(<App />);
    expect(host.lastCommit?.root?.props.text).toBe("before");

    startTransition(() => setLabel("after"));
    await vi.waitFor(() =>
      expect(host.lastCommit?.root?.props.text).toBe("after"),
    );
  });

  it("rejects a ref on <Fragment> with a message that says what to do", () => {
    const host = new MemoryHost();
    const ref = (_: FragmentInstance | null) => {};
    expect(() =>
      new WatchRoot(host).render(
        <Fragment ref={ref}>
          <Text>a</Text>
          <Text>b</Text>
        </Fragment>,
      ),
    ).toThrow(/refs on <Fragment> are not supported/);
  });
});
