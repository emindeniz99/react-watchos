# Changelog

## [0.13.1](https://github.com/emindeniz99/react-watchos/compare/react-watchos-v0.13.0...react-watchos-v0.13.1) (2026-12-17)


### Bug Fixes

* **deps:** clear the cross-spawn advisories and refresh the toolchain ([0702a1e](https://github.com/emindeniz99/react-watchos/commit/0702a1e494955f1a8622c0b216fbc02c07ff2c5b))
* **deps:** vendor quickjs-ng v0.18.0 ([04c56e7](https://github.com/emindeniz99/react-watchos/commit/04c56e7fec7244eb1989c96fb6c8c3bffa838b4f))
* **deps:** vendor quickjs-ng v0.18.0 ([ec8674c](https://github.com/emindeniz99/react-watchos/commit/ec8674c07362b6ff9e224d00bd56399f9a86972e))

## [0.13.0](https://github.com/emindeniz99/react-watchos/compare/react-watchos-v0.12.0...react-watchos-v0.13.0) (2026-10-04)


### Features

* **plugin:** add an icon option for the watch app ([35332cc](https://github.com/emindeniz99/react-watchos/commit/35332cc146ce4a977766e5ed475eb0d21a73d715))
* **plugin:** add an icon option for the watch app ([90d14ab](https://github.com/emindeniz99/react-watchos/commit/90d14ab28e3ae38ff9c40ce3d23b192a3b662670))

## [0.12.0](https://github.com/emindeniz99/react-watchos/compare/react-watchos-v0.11.0...react-watchos-v0.12.0) (2026-10-04)


### ⚠ BREAKING CHANGES

* **repo:** isOnDeviceAIAvailable() is replaced by getAIAvailability(), which resolves an AIAvailability string. AIErrorCode gains NETWORK_FAILURE, QUOTA_LIMIT_REACHED and SERVICE_UNAVAILABLE. Generation needs the managed Private Cloud Compute entitlement (plugin option privateCloudCompute), the network, and quota. See MIGRATIONS.md.

### Features

* **plugin:** add an opt-in Private Cloud Compute entitlement option ([8f7daa3](https://github.com/emindeniz99/react-watchos/commit/8f7daa3d6bb916ae6bfe3fc554c3708e4b7bca79))
* **repo:** run the AI API on Private Cloud Compute ([970ce32](https://github.com/emindeniz99/react-watchos/commit/970ce3221ed4f86833df995a677cfd5526d93a8a))


### Bug Fixes

* **plugin:** export app.plugin.js so eas-cli can resolve the config plugin ([c220d4b](https://github.com/emindeniz99/react-watchos/commit/c220d4b0870559583e645a12c397655eb0c656a7))
* **plugin:** export app.plugin.js so eas-cli can resolve the config plugin ([d314b47](https://github.com/emindeniz99/react-watchos/commit/d314b47becc6eb78a0150314a3d0e12a5daac0bf))
* **plugin:** give EAS the Xcode target name, not the product name ([4407b4a](https://github.com/emindeniz99/react-watchos/commit/4407b4a2fff64ea954826703e3e2936c883902ec))
* **plugin:** give EAS the Xcode target name, not the product name ([cee3b79](https://github.com/emindeniz99/react-watchos/commit/cee3b79ba1adb1d9ca6eff0e48486149bce3428c))
* **swift:** keep the SystemLanguageModel code out of watchOS builds ([5417c95](https://github.com/emindeniz99/react-watchos/commit/5417c95fdc7ad013f55ce362a9dcb53f46339580))

## [0.11.0](https://github.com/emindeniz99/react-watchos/compare/react-watchos-v0.10.0...react-watchos-v0.11.0) (2026-10-04)

The deployment floor is unchanged: watchOS 10. A raise to watchOS 26 was merged and then reverted before this release (PR #31, PR #38); nothing about it ships. `docs/design-deployment-floor-2026-10-03.md` records both decisions. The floor is now built and tested on a watchOS 10.5 simulator in CI on every pull request.


### Features

* **js, swift:** `background` takes a Fill: a colour as before, or `{ type: "linearGradient", colors | stops, start, end }`. `containerBackground` colours a whole TabView page (app only). ([0814a2e](https://github.com/emindeniz99/react-watchos/commit/0814a2e307ac505e95d1e4e4e23334ca81291f6e), [2c35b1a](https://github.com/emindeniz99/react-watchos/commit/2c35b1a4832f7dfc96b4dac2c47d19567da72dc2))
* **js, swift:** `fontDesign` on any node, inherited by every Text inside it. ([a922465](https://github.com/emindeniz99/react-watchos/commit/a922465cdac669af8889391d503160c8e497ffa1), [8e508a9](https://github.com/emindeniz99/react-watchos/commit/8e508a90790ddd10ac3d2e9c7e598cdcb7c99439))
* **js, swift:** `accessibilityHidden` hides a node and its subtree from VoiceOver, in the app and in widgets. ([99211e1](https://github.com/emindeniz99/react-watchos/commit/99211e1e7987336cc8f91bf50181228f1b7d792f), [a890a0e](https://github.com/emindeniz99/react-watchos/commit/a890a0e41bdfa9ffc53ccb3ac83cfc95d4e136fe))


### Bug Fixes

* **engine:** quickjs-ng 0.16.2 → 0.17.0: fixes an out-of-bounds read in `JS_NewTypedArray`, a reference-count bug in `Promise.withResolvers`, a `String.prototype.normalize()` crash and `JS_FreeCStringUTF16` on slice strings. Upstream tag verified against the vendored commit. ([37eaff8](https://github.com/emindeniz99/react-watchos/commit/37eaff8b281b96d1e6798da5888126853220a917))
* **swift:** a Button's derived label skips `accessibilityHidden` text instead of reading the hidden glyph. ([8315af7](https://github.com/emindeniz99/react-watchos/commit/8315af7d34eb838e4fd003c893258f22db2589c4))
* **build:** `tools/vendored-qjs/build.sh` serialises concurrent callers with a lock and installs the binary atomically; parallel test workers on a cold cache could execute a half-written engine (`ETXTBSY`, `EACCES`). Developer tooling only. ([89a1258](https://github.com/emindeniz99/react-watchos/commit/89a12582676bde71210a0b54db5e99592cf159af))


### Notes

* The TypeScript type of `background` widened from `ColorValue` to `Fill`. Passing values is unaffected; code that annotates the prop's type as `ColorValue` needs the new type.
* A `backgroundGradient` prop existed briefly on main and was folded into `background` before release; it never shipped.
* Dependencies: audit overrides for `brace-expansion`, lockfile refreshes, dev tooling to current (biome 2.5.14, knip 6.38, dependency-cruiser 18.4, vitest coverage 5.0.2), ranges raised to the versions the 7-day quarantine allows. Nothing published to consumers changed: runtime dependencies and peer ranges are as in 0.10.0. (PRs #33, #34, #37, #40, #41)

## [0.10.0](https://github.com/emindeniz99/react-watchos/compare/react-watchos-v0.9.1...react-watchos-v0.10.0) (2026-09-18)


### ⚠ BREAKING CHANGES

* **repo:** every served OTA bundle must be re-signed with the 0.10.0 signer. A 0.10.0 binary refuses a v2-signed bundle ("no publish sequence") and keeps whatever it is running; a 0.9.x binary refuses a v3-signed bundle. Publish the re-signed manifest with the app release that carries 0.10.0. `sequence` must be an integer in 1..2^31-1 (use a CI `run_number`, not `run_id`); pick timestamps OR a build counter per fleet, never both. `getUpdateState()` gains `sequence` and `sequenceHighWater`; exact-shape assertions need the new fields. See MIGRATIONS.md "0.9.x → 0.10.0".

### Features

* **repo:** bind a signed publish sequence into OTA bundles (scheme v3) ([ad96697](https://github.com/emindeniz99/react-watchos/commit/ad96697f511191f09932ed55d2a5b7ee0636b0a4))

## [0.9.1](https://github.com/emindeniz99/react-watchos/compare/react-watchos-v0.9.0...react-watchos-v0.9.1) (2026-09-18)


### Bug Fixes

* **plugin:** restore the apple-targets floor the release commit reverted ([0c26b56](https://github.com/emindeniz99/react-watchos/commit/0c26b5638f5297dc396e79471a91f79e2dddb820))

## [0.9.0](https://github.com/emindeniz99/react-watchos/compare/react-watchos-v0.8.0...react-watchos-v0.9.0) (2026-09-18)


### ⚠ BREAKING CHANGES

* **plugin:** consumers pinned to @bacons/apple-targets 4.0.0 get a peer-resolution error on install instead of a prebuild crash. Upgrade to 4.0.1 or later; nothing else changes.

### Bug Fixes

* **js:** resolve the OTA bundle URL without a backtracking regex ([330b701](https://github.com/emindeniz99/react-watchos/commit/330b701991708f91e66b80a807437d035c139f4c))
* **js:** resolve the OTA bundle URL without a backtracking regex ([496b1d5](https://github.com/emindeniz99/react-watchos/commit/496b1d59f1ea699accf354eec07977a03aad064b))
* **plugin:** raise the @bacons/apple-targets floor to 4.0.1 ([f115fcc](https://github.com/emindeniz99/react-watchos/commit/f115fcc1bb2aee280621ff964cd3f8650d6b80ae))
* **swift:** bound the Slider step to its range and a sane stop count ([3da2165](https://github.com/emindeniz99/react-watchos/commit/3da216575aa95dcc758b5e36d68950022ea1bea5))
* **swift:** degrade on out-of-range dates and Map regions instead of trapping ([50e4f39](https://github.com/emindeniz99/react-watchos/commit/50e4f397fb653d4197e88f218008d733f3a25235))
* **swift:** drop chart points beyond ±1e15 before Swift Charts sees them ([4f40ba9](https://github.com/emindeniz99/react-watchos/commit/4f40ba9eba2a8c6593ee109a03ab2059bf98b3c3))
* **swift:** render a continuous Slider when the step is not positive ([da7f790](https://github.com/emindeniz99/react-watchos/commit/da7f79016ab31bd556fe54f68d8e840205d32b55))

## [0.8.0](https://github.com/emindeniz99/react-watchos/compare/react-watchos-v0.7.0...react-watchos-v0.8.0) (2026-09-17)


### ⚠ BREAKING CHANGES

* **plugin:** the watch target's Info.plist no longer contains NSAllowsLocalNetworking or NSLocalNetworkUsageDescription unless the plugin option `localNetworking: true` is set. Development builds that use `react-watchos dev`, the inspector or LAN/loopback OTA must set it; a machine that prebuilt with it on must delete targets/watch/Info.plist to converge after turning it off, since the merge never removes keys.
* **host:** release builds no longer show the error banner or the startup error text. An app that relied on them as its user-facing error UI must ship an ErrorBoundary fallback; an app that relied on them to notice failures at all should pass a `diagnosticsSink`.

### Features

* **plugin:** ship symbolicate as a subcommand of the published CLI ([55e443a](https://github.com/emindeniz99/react-watchos/commit/55e443af4187fc6d026df386d3b5f27db987f19d))


### Bug Fixes

* **build:** point the shipped build types at react-watchos symbolicate ([eaad377](https://github.com/emindeniz99/react-watchos/commit/eaad377c969d5dc5fbd5a51dd21e8e5671be214e))
* **deps:** ship quickjs-ng v0.16.2 to consumers ([6a637df](https://github.com/emindeniz99/react-watchos/commit/6a637df0bd9f76f519d5f83e6f5ea00c7b08f111))
* **host:** keep diagnostic UI out of release builds, give them a sink instead ([7aca6ce](https://github.com/emindeniz99/react-watchos/commit/7aca6cec33e3faee06bfd425fe4eb86f357c8eba))
* **plugin:** guard the widget target's Swift glue before prebuild too ([bde4f38](https://github.com/emindeniz99/react-watchos/commit/bde4f386d2d881534d3925faa3bcdbaa3ab846fa))
* **plugin:** point the CLI's doc references at GitHub, not docs/ ([beace54](https://github.com/emindeniz99/react-watchos/commit/beace5459c1999579146fcd65d5863a65e2d8f29))
* **plugin:** restore the 0.7.0 local-network purpose string ([faa1da6](https://github.com/emindeniz99/react-watchos/commit/faa1da6f3d0c162773eadbfd11bd31d9df9165c0))
* **plugin:** stop shipping the ATS local-network exception by default ([fd6a4b7](https://github.com/emindeniz99/react-watchos/commit/fd6a4b7519c2778f4de0a81fc9087a11645fa7c1))
* **plugin:** write each scaffold glue file independently ([66b0339](https://github.com/emindeniz99/react-watchos/commit/66b03398fdb7d51e91d539901a0060c6770eecf0))
* **swift:** clamp TimerText since so a bad epoch cannot trap the range ([61062e6](https://github.com/emindeniz99/react-watchos/commit/61062e6ca6a6f6cbce87eed02b0b0c407a967753))
* **swift:** degrade an unknown DatePicker mode instead of asserting ([b039b08](https://github.com/emindeniz99/react-watchos/commit/b039b0824bd7ba30baf7aea855122ed42335d88c))
* **swift:** keep JS log and error text out of the release device log ([63a5b7d](https://github.com/emindeniz99/react-watchos/commit/63a5b7dac268525ad498fda133178f48a981088a))
* **swift:** ship a privacy manifest for the required-reason APIs ([bd61541](https://github.com/emindeniz99/react-watchos/commit/bd61541043225d4d36cebc2aa7971f1846cc60cc))
* **swift:** size the QuickJS stack guard to the thread an entry runs on ([2cf35df](https://github.com/emindeniz99/react-watchos/commit/2cf35df50cac17c4929a4ca191aed5e76499886d))
* **widget:** hand the extension's JS errors to the app, not the void ([9405768](https://github.com/emindeniz99/react-watchos/commit/9405768df9839bd064c3eb9107bd75e4bf35edf5))

## [0.7.0](https://github.com/emindeniz99/react-watchos/compare/react-watchos-v0.6.0...react-watchos-v0.7.0) (2026-09-03)


### Features

* **demo:** ground the ai screen in a hydration tool ([12d3a93](https://github.com/emindeniz99/react-watchos/commit/12d3a93a3711ad720808efb3b5d5c100359863c3))
* **demo:** stream the ai screen's result as it decodes ([acc670b](https://github.com/emindeniz99/react-watchos/commit/acc670b891ff107a11624dfd1e597d27a4ac70a4))
* **js:** accept the ipv6 loopback [::1] as an ota dev host ([290fa0a](https://github.com/emindeniz99/react-watchos/commit/290fa0a5c6913297831d88a77da281c51de31cb1))
* **js:** collapse the suite's mock invoke wire onto installInvokeHost ([046f81f](https://github.com/emindeniz99/react-watchos/commit/046f81f4163e4816e251d8a1138a9cde817a87ae))
* **js:** crown focus claim + observation on CrownRotation ([c952597](https://github.com/emindeniz99/react-watchos/commit/c952597707e4a267063799c9b871f4dc49f45755))
* **js:** let generateText declare tools the model can call ([9903556](https://github.com/emindeniz99/react-watchos/commit/9903556e5853db72ec96cb541ada285cae29670f))
* **js:** read appleMoveTime, the third ring's quantity ([5d76412](https://github.com/emindeniz99/react-watchos/commit/5d76412a4ffd9efa864fbe325c68bd06052f9658))
* **js:** stream, cancel and structure on-device generation ([44f6910](https://github.com/emindeniz99/react-watchos/commit/44f6910169d627600d72a23a540757fc84b0b615))
* **swift:** add hourly health buckets and live-stream deletions ([1897731](https://github.com/emindeniz99/react-watchos/commit/1897731caa247d4e99a08aa0ccb8ccba0c4980df))
* **swift:** bind the CrownRotation focus claim to @FocusState ([b4e5921](https://github.com/emindeniz99/react-watchos/commit/b4e592116a8f38877fa85fe44f72ef9c16ae27e0))
* **swift:** host generate — stream, cancel, guided generation ([e03cbc1](https://github.com/emindeniz99/react-watchos/commit/e03cbc1b340ef6f7d2fbd5621c0a8c1a81103478))
* **swift:** host tool round trip — park, push, resume ([0b765a4](https://github.com/emindeniz99/react-watchos/commit/0b765a46e07f15a559676a81234ae85c58e5eccf))
* **swift:** linux-tested ai wire — plan, schema subset, error codes ([4f45a27](https://github.com/emindeniz99/react-watchos/commit/4f45a27437bae5934a92b5984b6fa643fc70b1a7))
* **swift:** linux-tested tool wire — specs, replies, TOOL_FAILED ([4f02a5e](https://github.com/emindeniz99/react-watchos/commit/4f02a5e6222ac3a924ecf5b26284444def189633))


### Bug Fixes

* **js:** give covered routes the params of the entry they won ([cbd206b](https://github.com/emindeniz99/react-watchos/commit/cbd206bcc763b1ef7d39fd4bfe5aff82210f74d9))
* **js:** give the compiler-active test the build-family timeout ([8236443](https://github.com/emindeniz99/react-watchos/commit/82364436f89483ee2362f2b353bc645d0da27368))
* **js:** pin the vendored tag in the release-picker fixture ([80a5921](https://github.com/emindeniz99/react-watchos/commit/80a5921476b6296012a8f5e33761e1771210ed64))
* **swift:** retain the promise behind each parked rejection report ([1fd10d4](https://github.com/emindeniz99/react-watchos/commit/1fd10d41d90a77fd09e77956240760e6aee6310a))


### Performance Improvements

* **swift:** decode commits without codable's per-scalar try? cascade ([3fa1ba8](https://github.com/emindeniz99/react-watchos/commit/3fa1ba8fb62002ab2c7a688b2bf1b5d2c77d6c55))

## [0.6.0](https://github.com/emindeniz99/react-watchos/compare/react-watchos-v0.5.0...react-watchos-v0.6.0) (2026-08-21)


### Features

* **build:** emit a source map by default, make names buyable ([e4de98e](https://github.com/emindeniz99/react-watchos/commit/e4de98ec17467393e9483ba237f1746631378432))
* **build:** instrument statements for a DEBUG source-level debugger ([f63e278](https://github.com/emindeniz99/react-watchos/commit/f63e278fc6c2c8d108f4ad523ff712103195e7c8))
* **build:** keep a symbol store keyed by releaseId ([70d4292](https://github.com/emindeniz99/react-watchos/commit/70d429254c15e68746596ae7c4083f9d09446f41))
* **js:** add the runtime probe that parks the JS thread on a breakpoint ([d3105ce](https://github.com/emindeniz99/react-watchos/commit/d3105cef3dfd512ced94e8b5bb03676b035bfaae))
* **js:** render widget timelines without the reconciler ([9206f1a](https://github.com/emindeniz99/react-watchos/commit/9206f1a2a09ccac14c69491a843e65d4da357c66))
* **js:** resolve field stacks through the symbol store ([2c91919](https://github.com/emindeniz99/react-watchos/commit/2c91919837c56af15d83e9d13a02fa3b7e56301d))
* **plugin:** serve DAP from the dev server via `react-watchos debug` ([04105ab](https://github.com/emindeniz99/react-watchos/commit/04105abad51564e4990c946e15603e8f47db198e))
* **swift:** install a blocking __debugPoll host hook in DEBUG ([24a8e4a](https://github.com/emindeniz99/react-watchos/commit/24a8e4a0cb72abf6abfac0441a14fec42cdab5ba))


### Bug Fixes

* **build:** clear the two shellcheck findings in run-watch-sim.sh ([5631ce0](https://github.com/emindeniz99/react-watchos/commit/5631ce03a3281d47c42eae10d475cc945490c2aa))
* **build:** keep debug tables in the shipped .qbc ([450e871](https://github.com/emindeniz99/react-watchos/commit/450e8718ddc6342a8ee928fbb2d4b36f706b3073))
* **build:** lint the Node tooling Biome silently stopped seeing ([a6bb48d](https://github.com/emindeniz99/react-watchos/commit/a6bb48d67471666b9ff3e3663c79fe239f88e4c4))
* **js:** hoist the duplicated raw-text error string ([f770c82](https://github.com/emindeniz99/react-watchos/commit/f770c82020e317a2e79cfcb34b3f51fb8acd5612))
* **js:** resolve call-site names across the one-column boundary gap ([b6e432a](https://github.com/emindeniz99/react-watchos/commit/b6e432ab4ad3b58f4a998906f7cc66299324c8e6))
* **js:** stamp the dbg.json fallback with the manifest version ([91a420f](https://github.com/emindeniz99/react-watchos/commit/91a420fa72f62ede9c1c64d4adcd2415ebfdb488))
* **swift:** strip source text from on-device OTA bytecode cache ([c898a94](https://github.com/emindeniz99/react-watchos/commit/c898a9485964118231f57b8c0ceacf0e2747a931))

## [0.5.0](https://github.com/emindeniz99/react-watchos/compare/react-watchos-v0.4.0...react-watchos-v0.5.0) (2026-08-20)


### ⚠ BREAKING CHANGES

* **build:** buildBundles([...]) and `react-watchos build` now minify. Shipped bundles change bytes, so every OTA releaseId changes (it is FNV-1a over the emitted bytes), and your own components appear in ErrorBoundary/inspector stacks as `at t` rather than `at ShoppingList`. Opt out with --no-minify or { minify: false }. A build script that already passes minify explicitly keeps its own value and is unaffected. If you assert on your bundle's TEXT in a test, build that fixture with the opt-out.

### Features

* **build:** ship minified bundles by default ([1c7e20f](https://github.com/emindeniz99/react-watchos/commit/1c7e20fa61d3e31b22798d9b28057d139fd0704b))
* **swift:** read HRV SDNN and resting heart rate from HealthKit ([5fb6ef0](https://github.com/emindeniz99/react-watchos/commit/5fb6ef0e47c33ff3c08184c3f5c06858840a697a))
* **swift:** read the activity rings and their goals ([8521339](https://github.com/emindeniz99/react-watchos/commit/8521339608d55d889ecb77ef5feecc4720e2a18a))
* **swift:** read the user's saved workout history ([bd66542](https://github.com/emindeniz99/react-watchos/commit/bd665425a82747326df2c13d94964c62c139082e))
* **swift:** stream new health samples while the app is open ([5ecbd8a](https://github.com/emindeniz99/react-watchos/commit/5ecbd8ad4f8c8f5341f19f035baf5b02975ffbb6))
* **swift:** widen the HealthKit read vocabulary to fourteen types ([9cd5808](https://github.com/emindeniz99/react-watchos/commit/9cd5808ddce6ac0c9a80d5f3b5b75fb0305175cf))


### Bug Fixes

* **plugin:** name blood oxygen on the HealthKit permission sheet ([15c6840](https://github.com/emindeniz99/react-watchos/commit/15c6840520fc9e91fb661a69899d102676727306))

## [0.4.0](https://github.com/emindeniz99/react-watchos/compare/react-watchos-v0.3.0...react-watchos-v0.4.0) (2026-08-12)


### ⚠ BREAKING CHANGES

* **js:** a handler function subscribed TWICE and left subscribed now fires twice per event, where the Set's function-identity dedup used to collapse it to one call. That collapse was the bug, not a feature — but it is observable at runtime with no compile error, so consumers who double-subscribe one function (a re-render that registers without cleaning up, two components sharing a module-level callback) will see doubled side effects: two haptics, two state updates, two log lines. Subscribe distinct functions, or unsubscribe on cleanup.

### Bug Fixes

* **js:** drop non-finite widget entry date/relevance from payload ([b93b251](https://github.com/emindeniz99/react-watchos/commit/b93b25194730dfbd9b29625bc70f5a4250266f7b))
* **js:** give each native-event subscription its own identity ([56f765c](https://github.com/emindeniz99/react-watchos/commit/56f765c2ef2866a3f1a352ca34b4bc89c840a641))
* **js:** reinstall the invoke settle bridge on every call, not once ([7becc9a](https://github.com/emindeniz99/react-watchos/commit/7becc9a81585cb32a9c3ef0b2708189780941a04))
* **js:** require dotted-quad literal before treating host as private ([8a08df3](https://github.com/emindeniz99/react-watchos/commit/8a08df384da068d212d6e4ec98b0d310aa176464))
* **plugin:** fail prebuild loudly when the watch target has no Swift ([99bf25a](https://github.com/emindeniz99/react-watchos/commit/99bf25abbb7d671c19f902003af52e97f36d8c56))
* **swift:** defer unhandled-rejection reports until the JS turn drains ([12418dc](https://github.com/emindeniz99/react-watchos/commit/12418dc96db96b7c641758fa07c257c853688945))
* **swift:** hop to main before reading onFinished in bridges ([2d0b37d](https://github.com/emindeniz99/react-watchos/commit/2d0b37de63daad8825a523e0785ae96b51df7679))
* **swift:** make notification-permission isolation truthful ([d1cadfc](https://github.com/emindeniz99/react-watchos/commit/d1cadfcb01458a13eb264c97c0e1c79561861af4))
* **swift:** park watchConnectivity.file events until JS is ready ([4ce1a06](https://github.com/emindeniz99/react-watchos/commit/4ce1a066eb8ae832c4d8437fa1d30825d82c583e))
* **swift:** read session/epoch on main in WorkoutSessionOwner ([a326cf4](https://github.com/emindeniz99/react-watchos/commit/a326cf4228c5a42398b64f9f218da86952e3fa91))
* **swift:** serialize WorkoutPlanBridge's scheduler mutations ([8c97a66](https://github.com/emindeniz99/react-watchos/commit/8c97a669588c6049536b67671e285f0056a9a27f))
* **swift:** verify bundle.qbc's content hash against bundle.js at boot ([ba3c1b0](https://github.com/emindeniz99/react-watchos/commit/ba3c1b0ff5874f4c054ef07c2080769defca01df))
* **swift:** widen transferLock to cover the transferFile call ([c2edc0d](https://github.com/emindeniz99/react-watchos/commit/c2edc0d65bb178b520c9f73645553b856f7e5371))

## [0.3.0](https://github.com/emindeniz99/react-watchos/compare/react-watchos-v0.2.1...react-watchos-v0.3.0) (2026-08-10)


### ⚠ BREAKING CHANGES

* **js:** TabView's `style="carousel"` is now `style="page"`. Unreleased on npm — 0.2.1 has no `style` prop at all — so only trees built against main since 2026-08-10 are affected.

### Features

* **swift:** TabView opts into watchOS's crown-driven verticalPage style ([062db05](https://github.com/emindeniz99/react-watchos/commit/062db055ecbf36bebf8e68d14322fbf93ef26077))


### Bug Fixes

* **js:** TabView's pager style names real SwiftUI styles, and is tested ([38c95d7](https://github.com/emindeniz99/react-watchos/commit/38c95d72ee9d13b7c93348aaf8ddafba17d3eadf))

## [0.2.1](https://github.com/emindeniz99/react-watchos/compare/react-watchos-v0.2.0...react-watchos-v0.2.1) (2026-08-10)


### Bug Fixes

* **swift:** restore the watchOS build under Xcode 26.6 strict concurrency ([0b61c7d](https://github.com/emindeniz99/react-watchos/commit/0b61c7d1b420900b4ef3350c4db827ffc610a7c3))

## [0.2.0](https://github.com/emindeniz99/react-watchos/compare/react-watchos-v0.1.0...react-watchos-v0.2.0) (2026-08-07)


### Features

* **js:** public test harness — mountApp/resetApp, installInvokeHost, pushDeepLink ([050867f](https://github.com/emindeniz99/react-watchos/commit/050867fe4c67028bcf9a04ea8d3fca35766a83ea))


### Bug Fixes

* **build:** pin the automatic JSX runtime in the esbuild preset ([1382e26](https://github.com/emindeniz99/react-watchos/commit/1382e26451fd26616649f456fca3b753d9a335bf))
* **docs:** drop the package version from generated API docs ([4fbc2c3](https://github.com/emindeniz99/react-watchos/commit/4fbc2c32f401b510972bac53cee7cd462a22f4a4))
* **js:** consumers no longer need @types/node to typecheck the shipped source ([723914e](https://github.com/emindeniz99/react-watchos/commit/723914e7c9d1a8150150575036cbe0d7dd99bf39))
* **js:** declare process.env non-optional so strict typecheck passes ([a2edfd2](https://github.com/emindeniz99/react-watchos/commit/a2edfd202801a4bd0c87f0f2def2665ae17b08fd))
* **plugin:** quote the SwiftPM package path in the pbxproj for registry installs ([2178aa5](https://github.com/emindeniz99/react-watchos/commit/2178aa5bc2108e10223afd5c6246b81e048dbc7e))
* **plugin:** refuse a watch target named exactly like the app ([b7e2480](https://github.com/emindeniz99/react-watchos/commit/b7e2480cc29bc110a947ce710ca3f1dc6a43389a))
