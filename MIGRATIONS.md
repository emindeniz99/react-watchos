# Migrations

Pre-1.0, **breaking changes ship as minor versions** (`0.x` semver:
`^0.1.0` never auto-upgrades you into `0.2.0`). The CHANGELOG says *what*
changed; this file says what a consumer *does* about it. Entries are newest
first, and only versions with consumer-facing action items appear.

<!-- Placement: repo root, next to README/CONTRIBUTING, and shipped nowhere —
     it is outside js/, so it cannot be listed in js/package.json `files`
     without a copy step. js/CHANGELOG.md IS shipped (it lives inside the
     package); the npm-page README links here by absolute GitHub URL so a
     registry consumer can still find it. -->

## 0.13.x → 0.14.0

**react-watchos now needs React 19.3 and Expo SDK 58.** The peer ranges
moved from `react ^19.2.0`, `react-reconciler 0.33.0`, `expo >=56.0.0` and
`@expo/config-plugins >=56.0.0` to `react ^19.3.0`, `react-reconciler
0.34.0`, `expo >=58.0.0` and `@expo/config-plugins >=58.0.0`. Expo SDK 58
is the first SDK whose `expo install` pins React 19.3, and the watch bundle
must contain exactly one React copy, so the two move together.

- Upgrade the app to Expo SDK 58 (`npx expo install expo@^58` and then
  `npx expo install --fix`), which moves `react` to 19.3.0 and
  `react-native` to 0.88.
- Set `react-reconciler` to exactly `0.34.0` in the app's `package.json`.
- If you use `@types/react`, move it to `~19.3.0`.

Two React 19.3 features have no watch counterpart. `<ViewTransition>`
renders its children and the update commits without an animation. A ref
on `<Fragment>` throws `refs on <Fragment> are not supported`; put the ref
on a component inside the fragment instead.

## 0.11.x → 0.12.0

**The AI API now runs on Apple Intelligence via Private Cloud Compute, the
only language model the watchOS 27 SDK offers.** Up to 0.11.0 the native side
targeted the on-device `SystemLanguageModel`, which the watchOS 27 SDK marks
unavailable on watchOS, so the code never compiled for the watch: Xcode 26
builds compiled it out, and Xcode 27 builds of 0.11.0 failed outright. In
0.12.0 `generateText` and `generateObject` send each request to Apple's server
model through `PrivateCloudComputeLanguageModel`. Three things follow from
that and change what your app has to handle:

- Your watch target needs Apple's managed
  `com.apple.developer.private-cloud-compute` entitlement. Apple grants it
  per team on request (developer.apple.com/private-cloud-compute). Once your
  team has it, set the config plugin's new `privateCloudCompute: true` option
  and run `expo prebuild`; the plugin adds the entitlement to the watch target
  and to the EAS app-extension entry. The option defaults to `false`, because
  an App ID without the grant fails provisioning.
- Every generation needs a network connection and counts against the
  person's daily Private Cloud Compute quota. Three new `AIErrorCode` values
  cover that: `NETWORK_FAILURE`, `QUOTA_LIMIT_REACHED` (the daily quota is
  spent; retrying soon does not help) and `SERVICE_UNAVAILABLE`. `TIMEOUT` can
  now also come from the model itself. A `switch (error.code)` with an
  exhaustive `never` check stops compiling until you handle the new codes.
- `isOnDeviceAIAvailable(): Promise<boolean>` is gone. Call
  `getAIAvailability(): Promise<AIAvailability>` instead. It resolves
  `"available"`, `"deviceNotEligible"`, `"systemNotReady"` or `"unsupported"`
  (no model to ask: watchOS below 27, a build without the watchOS 27 SDK, or
  no AI-capable host). The old `true` maps to `"available"`.

Action: replace `await isOnDeviceAIAvailable()` with
`(await getAIAvailability()) === "available"`, or branch on the reason.
Handle the three new error codes where you surface AI errors. Request the
entitlement, then turn on `privateCloudCompute`. The `aiAvailability` invoke
now resolves a string instead of a boolean. Across an OTA boundary that
degrades safely in both directions: a new bundle on an old binary reads the
boolean as `"unsupported"`, and an old bundle on a new binary sees `false`.

## 0.9.x → 0.10.0

**Every OTA bundle you serve must be re-signed: the signing scheme is now
`v3` and binds a publish `sequence`.** At the same compatibility `version`
nothing in the `v2` signed bytes was ordered, so whoever answered the
manifest URL could re-serve an earlier signed build and the watch installed
it as a fresh release; only the signed expiry bounded that window (audit
2026-09-04, Major #3). The signed message is now
`v3:<keyId>:<version>:<sequence>:<expiresAt>:<bundle-js>`. `signManifest`
fills `sequence` in (the signing time in epoch seconds; pass
`sequence: <integer>` for a CI build number) and writes it into
`manifest.json`; the watch keeps the highest value it has accepted at save
next to the anti-rollback mark and refuses anything lower. The signature
covers the scheme prefix, so a 0.10.0 binary rejects a `v2`-signed bundle as
unsigned (`OTA update rejected: no publish sequence …`) and keeps whatever it
is running (the shipped bundle right after the binary upgrade, or the last
`v3` bundle it accepted); a 0.9.x binary rejects a `v3`-signed bundle the
same way and keeps its last accepted one. There is no compatibility branch
on either side. A `v2` record already on a device is dropped at the new
binary's first boot re-verification; the shipped bundle runs until the next
check installs a `v3` bundle.

Action: upgrade the package, rebuild, and sign with the 0.10.0
`signManifest` (or this repo's `pnpm ota:sign`) — the call shape is
unchanged. Publish the re-signed manifest with the app-binary release that
carries 0.10.0, not before: a fleet on the old binary stops taking updates
from a `v3` manifest until the app updates. Raise `OTAConfig.shippedVersion`
in lockstep, as docs/ota-signing.md §3 already requires, so the one shipped
boot after the upgrade is not blocked by the hard gate. Rolling back a bad
release is now a re-sign, not a re-serve: sign the older bundle again (it
gets a fresh `sequence`); re-serving its old manifest is refused by every
device that took the newer one. Keep the signing machine's clock on NTP or
pass an explicit `sequence`; a clock that jumps backwards produces a bundle
the fleet refuses, and `ota:sign` prints the bound value so the log shows
it. Use timestamps OR a build counter per fleet, never both: one default
signing raises the mark to ~1.7e9 and every later build-number publish is
refused until you pass a sequence above it. The value must fit in
1..2^31-1 (Swift `Int` is 32-bit on `arm64_32` watches; use GitHub's
`run_number`, not `run_id`) — `signManifest` refuses anything larger. If
you hand-write manifests, add the integer `sequence`.
`getUpdateState()` gains `sequence` (the running record's) and
`sequenceHighWater` (the device's mark) — exact-shape assertions need the
new fields. `applyUpdate` takes `sequence` as a new eighth argument;
`fetchAndApplyUpdate` forwards it from the manifest.

## 0.8.x → 0.9.0

**The `@bacons/apple-targets` peer floor is 4.0.1.** The range was
`^4.0.0`, and 4.0.0 cannot register this package's widget target: it has
no `watch-widget` type, so `expo prebuild` dies in `getFrameworksForType`
with `Cannot read properties of undefined (reading 'frameworks')`. 4.0.1
is the first release that carries the type. Found by the CI leg that now
installs the packed tarball next to the lowest version every peer range
admits; 4.0.0 had never been run against, only declared.

Action: `pnpm update @bacons/apple-targets` (or `npm`/`yarn` equivalent)
if your lockfile holds 4.0.0 — the range `^4.0.1 || ^5.0.0` is what the
package now asks for. Nothing else changes.

## 0.7.x → 0.8.0

**The watch target no longer ships an App Transport Security exception by
default.** Every prebuild used to write `NSAppTransportSecurity:
{ NSAllowsLocalNetworking: true }` and an `NSLocalNetworkUsageDescription`
into the watch target's Info.plist, in release builds too, with no option
to turn it off. An Info.plist is per target, not per build configuration,
so the global exception meant for the development loop went into every
store build. The config plugin now emits both keys only when its new
`localNetworking` option is `true`.

What depends on it: everything in the plain-http dev flow — the DEBUG
dev-server poll (`react-watchos dev`, `ReactWatchDevServerURL`), the
inspector and debug poll, and OTA from a Mac on the LAN or loopback. All of
them fetch from an IP address, which ATS blocks on watchOS 10+ without the
exception; the failure is silent (the poll swallows its error, so hot
reload just stops happening).

Action: add `"localNetworking": true` to the plugin options for the builds
you develop with, and keep it out of the ones you ship. `app.json` cannot
vary per build, so an `app.config.js` keyed on the build profile is the
place: `localNetworking: process.env.EAS_BUILD_PROFILE !== "production"`.
Then `expo prebuild`. The demo and `examples/expo-watch-app` set it in
`app.json` because both exist to run the dev loop. When you flip the option
off on a machine that already prebuilt with it on, delete
`targets/watch/Info.plist` first: the in-prebuild merge adds keys to that
generated file and never removes them. If your repo tracks that file,
commit the deletion too — a clean checkout and EAS converge on their own
only when the file is untracked (the demo and the example gitignore
`targets/*/Info.plist`); tracked, it keeps shipping the exception from
every EAS build after the upgrade.

**Release builds no longer draw the developer diagnostic banner or the
full-screen startup error text.** Both carried raw JS stack traces and Swift
error descriptions with no way to turn them off — `ReactWatchRootView` had
no knob. They are now `#if DEBUG`: a release build shows nothing for a
recoverable diagnostic and a wordless ⚠︎ symbol for a boot failure.

Action:
- If your app relied on the banner/startup text as its user-facing error UI,
  render your own. `<ErrorBoundary fallback={...}>` covers render throws.
  Every other failure class — promise rejections, event-handler throws, boot
  failures — is a `js`-subsystem diagnostic, and those are deliberately
  never pushed into JS (a listener that throws would feed the next error).
  The only place that sees them is the native side: implement
  `DiagnosticsSink` and pass it to the new
  `ReactWatchRootView(diagnosticsSink:)` parameter, then drive whatever UI
  or telemetry you want from `emit(_:)`.
- If your app relied on the banner to *notice* a failure at all — nothing
  else surfaced it — the same sink is the replacement. This is the
  fleet-telemetry hook docs/debugging.md already described; it was hardcoded
  to `LogDiagnosticsSink` before this release.
- Diagnostics recorded before the bundle finishes evaluating — the OTA
  rollback notice, `boot.*`, `ota.updateRequired` — now replay into JS's
  `onDiagnostic` once the bundle is ready, instead of being dropped. No
  action needed to receive them; a handler that assumed only post-boot
  diagnostics would arrive now also sees these, and a listener registered
  at module top level sees them in order.

**JS log and error text is private in the release device log.** `console.*`
output and JS error messages used to be written to the unified log with
`privacy: .public`, so whatever the app logged — health samples, locations,
tokens — persisted on the watch in the clear. In a release build the message
text now reads `<private>` in Console.app and `log stream`; the structural
fields (code, severity, subsystem, level) stay public so filtering still
works. DEBUG builds are unchanged.

Action: none for the app. If you read release-build logs to debug field
issues, that text is gone — route it through `diagnosticsSink` instead.

## 0.6.x → 0.7.0

**`installInvokeHost` (from `react-watchos/testing`) changed two defaults.**
An invoke method with no matching entry in the handlers you pass now
resolves the void wire (`undefined`) instead of JSON `null`, and a thrown
`Error` now rejects with its own `message` instead of degrading to a generic
`{}`.

Action, only if a test asserts on the *old* default:
- `expect(await someUnlistedMethod()).toBeNull()` → now resolves
  `undefined`; update the assertion (this also matches what native actually
  sends for a `Void` op).
- A handler that returns `undefined` — including one that returns nothing
  at all, e.g. `() => { sideEffect(); }` — now resolves the same void wire
  instead of the old `result ?? null` fallback to JSON `null`; update an
  assertion that expected `null` back.
- A handler that `throw`s a plain `Error` to simulate a native rejection now
  surfaces that `Error`'s own `message` on the caught `{code, message}`
  instead of an opaque fallback; update an assertion that expected the old
  generic message, or throw `{ code, message }` directly to control it.

New, optional: handlers now receive the method name as a second argument,
and an entry keyed `"*"` handles any method with no entry of its own — throw
`{ code: "UNKNOWN_METHOD", message }` from it to mirror native's reply for a
method your handlers don't cover, instead of the lenient void default.

## 0.5.x → 0.6.0

**Widget timeline views now render without the React reconciler.** The
element tree a `registerWidget` `render()` returns (each entry's `view`) —
and any direct `renderToTree` call — is walked ONCE by a plain static
renderer (`js/src/staticRender.ts`) instead of being mounted on a fiber.
What one-shot rendering always implied is now enforced: a widget component
is a **pure function of its props and the stores it reads**.

- **Effects never run.** `useEffect`/`useLayoutEffect`/`useInsertionEffect`
  are no-ops, and a class component contributes `render()` only — no
  `componentDidMount`, and no error-boundary catch (a throwing widget was
  already isolated per kind by the publish loop, and still is).
- **State never updates.** `useState`/`useReducer` hand back their initial
  value, and calling a setter *during* the render **throws**. Under the
  fiber a render-phase update re-rendered before commit; here there is no
  second render to produce, so it fails loud instead of serializing a tree
  the update never reached.
- **`Suspense`, `lazy()` and portals throw**, naming the offending type,
  rather than quietly rendering something a fiber render would not have.

Everything a static tree *can* honour still works, asserted node-for-node
against the fiber path (`js/test/staticRender.test.tsx`): function and class
components, `memo`, `forwardRef`, `Fragment`, arrays and keys, context
(`ThemeProvider`/`TranslationProvider` included), `useMemo`, `useCallback`,
`useRef`, `useSyncExternalStore`, `useId`, and the React Compiler's memo
cache. The wire shape is unchanged, and the same walker runs in the app's
`publishWidgets()` — so a violation surfaces at publish time in your own
runs (the kind is dropped from the payload with a logged
`render failed for "<kind>"`), not as a silently different tree on the
watch face. (Why: react-reconciler + scheduler were 83.8% of the widget
bundle — 153,362 B → 27,870 B minified once cut — and that much of the
extension's 16 MB JS heap on every timeline request.)

Action: read state during render; keep interaction an AppIntent
(`registerIntent` — function props still serialize to the literal `true` and
are never invoked widget-side); import widget components statically instead
of `lazy()`.

```tsx
// 0.5.x — legal under the fiber (a render-phase update re-renders):
// 0.6.0 — the setter throws.
function HydrationRing(_: WidgetRenderContext) {
  const [count, setCount] = useState<number>();
  if (count === undefined) setCount(hydrationStore.glasses);
  return <Gauge value={count ?? 0} min={0} max={8} label="Water" />;
}

// 0.6.0 — the render is the only pass, so the read belongs in it:
function HydrationRing(_: WidgetRenderContext) {
  return <Gauge value={hydrationStore.glasses} min={0} max={8} label="Water" />;
}
```

The effect-flavoured spelling of the same mistake —
`useEffect(() => setCount(hydrationStore.glasses), [])` — does **not** throw: the
effect never runs, so the widget renders the initial value. It rendered the
initial value on 0.5.x too (the tree was serialized straight after the first
commit, before any passive effect fired) — the walker turns that timing
accident into stated semantics.

The rest of 0.6.0 needs no action, all of it additive: every build now
writes a source map beside the bundle (`sourcemap: "external"` — no
`sourceMappingURL` comment is appended, so the shipped bytes and the OTA
`releaseId` hashed from exactly those bytes are unchanged; opt out with
`--no-sourcemap` / `{ sourcemap: false }`). Keep the `.map` OUT of your
target's assets — it is a build artifact for symbolicating a stack after the
fact; the watch never reads it. `keepNames`, the releaseId-keyed `symbols` store, and
the source-level debugger (`react-watchos dev --debug` +
`react-watchos debug`) are opt-in; `process.env.REACT_WATCH_DEV` is now
defined in every preset build (`"1"` dev / `""` shipping), so an entry can
fence dev-only wiring the way the demo fences the inspector.

## 0.4.x → 0.5.0

**The shipping build now minifies by default.** `buildBundles([…])` defaults
to `minify: true`, and `npx react-watchos build` does the same. Measured on
this repo's own bundles: the app went 605 KB → 195 KB (-68%) and the widget
~501 KB → ~150 KB (-70%); through the reference C host the minified bundle
also holds a 1.4 MB QuickJS heap instead of 2.1 MB and boots in 31.7 ms
instead of 44.1 ms. The dev path is unchanged and stays readable —
`watchBuildOptions` still defaults to `minify: false`, and `react-watchos dev`
pins it there explicitly.

It is not free: minification renames locals, and React's production frame
builder uses `fn.displayName || fn.name`, so your own components appear in
ErrorBoundary/inspector stacks as `at t` rather than `at ShoppingList`. Host
frames (`at VStack`, `at Text`) and the diagnostics ring are unaffected. Prop
names are never renamed (the wire protocol and the `__host` bridge are property
names — `mangleProps` is deliberately not used).

Action: none to keep the new default — unless your build script already passes
`minify` to `buildBundles` explicitly, in which case your value still wins and
nothing changes. `examples/expo-watch-app/scripts/build-targets.mjs` did exactly
that until this release (`--minify`/`MINIFY=1`, i.e. `false` with no flag set),
so anyone who copied it keeps shipping the same bytes; delete the option to take
the new default, or invert it to `--no-minify` the way both examples now do.

To opt out deliberately, pass `--no-minify` to the CLI or `{ minify: false }` to
`buildBundles`; `--minify` still parses, and `--no-minify` wins if both are
given. If you assert on your bundle's TEXT in a test (e.g. that a string
appears in the output), that assertion now reads a minified bundle — build
that fixture with the opt-out.

The HealthKit widening that shipped alongside needs no code change:
`requestHealthAuthorization({ read: [...] })` names what you request, so the
authorization sheet grows only when you ask for the new types. One default
did move: the config plugin's fallback `NSHealthShareUsageDescription` was
reworded to name what `health.ts` can now read — the old string never
mentioned blood oxygen while the sheet showed that row for any app reading
`oxygenSaturation`. The plugin only fills the key when you set none, so the
next `expo prebuild` picks the new string up; if you supply your own, make
sure it names every category you actually read — a sheet requesting a type
its purpose string never mentions is what App Review reads as a lie.

## 0.3.x → 0.4.0

**Duplicate native-event subscriptions now fire once each, not once total.**
`registerNativeListener` (and everything built on it — `onBleState`,
`onPhoneMessage`, sensor streams) used to store handlers in a
`Set<NativeEventHandler>`, which dedupes by function identity: subscribing
the SAME function twice collapsed to one entry, and the first unsubscribe
deleted it, silencing the subscription that was still live. Each
subscription now carries its own identity, so it also delivers its own
call.

Action: only if you deliberately subscribe one function reference more
than once and rely on the old collapse — you will now see the side effect
twice (two haptics, two state updates). Either subscribe distinct
functions, or unsubscribe in cleanup so a re-render cannot stack
subscriptions. Nothing to do if your effects already return their
unsubscribe.

## 0.2.x → 0.3.0

No action required unless you set `TabView`'s brand-new `style` prop
between 2026-08-10 and this release: `"carousel"` was renamed `"page"`.
The old name promised a SwiftUI style the renderer never applied
(`.carousel` is deprecated in SwiftUI, and the value mapped to "no
modifier"), so it now names what it does. Omitting `style` is unchanged
and still means "SwiftUI's own default pager".

### Why there is no codemod

Migrations here are one-line prop edits a search-and-replace handles, and
the whole consumer base fits in a room. A `next/expo`-style codemod CLI
earns its maintenance only when a breaking change is mechanical AND wide —
so the trigger is written down instead of the tool: ship a jscodeshift
codemod for the FIRST migration that rewrites more than a handful of call
sites in a consumer we do not own. Until then, this file is the migration
tool.

## 0.1.x → 0.2.0

No action required — 0.2.0 is additive for anyone who started on the
published 0.1.0 (new `react-watchos/testing` harness, WorkoutKit spike
verification, engine bump to quickjs-ng 0.16.1, packaging fixes).

New, worth adopting in tests:

```ts
import { installInvokeHost, mountApp, pushDeepLink, resetApp } from "react-watchos/testing";

afterEach(resetApp);            // disposes roots — no more "a root is already mounted"
const { calls } = installInvokeHost({ requestNotificationPermission: "granted" });
mountApp(<App />, new MemoryHost());
pushDeepLink("myapp://settings"); // link presses are native-confirmed; this is how tests navigate
```

## Workspace-era code (pre-0.1.0 forks) → 0.1.x

For apps that consumed the renderer as `react-native-watchos` from a
monorepo workspace before the first npm release. The worked example is the
`ctrl-a-remote` migration (playground commit `63e331e3`).

1. **Identity**: dependency and imports rename `react-native-watchos` →
   `react-watchos`; install from the registry, pinned to the current
   version per [Versioning & stability](./README.md#versioning--stability)
   (not `^0.1.0` — that range resolves only to 0.1.0, which shipped with
   the pbxproj-quoting and JSX-runtime bugs fixed since), and drop the
   `../react-native-watchos/js` workspace member.
2. **BLE (and every fallible API) rides the invoke channel** (CX-022):
   `bleConnect`/`bleWrite`/`bleSubscribe` return promises settled by native.
   There is no `__host.ble` channel any more. If your app treats
   `onBleState` as the state authority (it should), `void ...().catch(() => {})`
   on the call promises is legitimate; tests mock the wire with
   `installInvokeHost()` instead of a hand-rolled `__host`.
3. **Navigation is route-based, confirmed — and lazy** (ARCH-09):
   `NavigationLink` takes `to` + `label`/`children` as ROW content;
   destinations live in `NavigationRoute`s; wrap the app in
   `NavigationProvider` (+ `scheme`) and control the stack with
   `useNavigation`'s `path`/`setPath`. A link press is confirmed by the
   native stack — in tests, navigate with `pushDeepLink("scheme://route")`.
   Lazy is the part that bites code that used to eager-mount: only the root
   and the screens on the active path are mounted, so a bare
   `useEffect(..., [])` in a screen runs at first open (not at launch), and
   **screen-local state drops when the screen is popped** — lift state that
   must survive a pop into a store or a context above the stack. Covered
   screens stay mounted while a deeper screen is on top, so focus-scoped
   side effects (BLE, sensors, polling) belong in `useFocusEffect`, which
   cleans up on blur where a plain effect keeps running.
4. **Phone-pushed state arrives on its own channels** (ARCH-12):
   WatchConnectivity inbound is split by delivery semantics, and
   phone-pushed application context / user info **no longer arrive on
   `onPhoneMessage`**.

   ```ts
   // workspace era: one merged inbound stream
   onPhoneMessage((payload) => applySettings(payload));
   // 0.1.x: subscribe the channel matching how the phone sent it
   onApplicationContext(applySettings); // updateApplicationContext: latest-wins state
   onUserInfo(recordEvent);             // transferUserInfo: FIFO, survives suspension
   onPhoneMessage(handleMessage);       // sendMessage: interactive, phone reachable now
   ```

   The outbound mirrors (`updateApplicationContext`, `transferUserInfo`)
   arrived in the same split, additively.
5. **One root at a time** (ARCH-08): `runApp` throws if a root is mounted.
   Tests use `mountApp` + `afterEach(resetApp)` from `react-watchos/testing`.
6. **Testing imports**: `findByType`/`findByText` moved to
   `react-watchos/testing` long ago; the new harness lives there too.
