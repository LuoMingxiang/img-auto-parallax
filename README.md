# Reduced-motion library and docs evidence

Baseline: `8546ae7878b6ceca7bfcd83f2e982d4020710b63` (upstream main).
Fix: `1df5735d03dab71e2c5fba31b3db10b7d026c383`.

## Contract

`idle="sway"` now follows the system reduced-motion preference, including runtime changes, in both the component and `createParallaxMotion()`. Configuration by the developer does not imply a playback choice by the visitor. Manual input remains available. Applications can set `ignoreReducedMotion = true` only after the visitor explicitly asks to play; this boolean property reflects `ignore-reduced-motion`. The override affects idle sway only. Setting idle to none still pauses, even if the override remains true. The automatic touch scroll fallback keeps its existing policy.

The docs use this library behavior, stop autoplay for a runtime reduce preference, preserve manual stops, and only set the override for an explicit Playground sway selection. Generated snippets and fullscreen copies preserve that choice.

## Recordings

| Scene | Before | After |
| --- | --- | --- |
| Standalone library, initial reduce, no input (16 s) | [MP4](library-reduce-before.mp4) | [MP4](library-reduce-after.mp4) |
| Standalone library, runtime reduce, no input (8 s) | [MP4](library-runtime-before.mp4) | [MP4](library-runtime-after.mp4) |
| Homepage, reduce, no input (16 s) | [MP4](home-reduce-before.mp4) | [MP4](home-reduce-after.mp4) |
| Playground default, reduce, no input (8 s) | [MP4](playground-reduce-before.mp4) | [MP4](playground-reduce-after.mp4) |

[Explicit playback under reduce through the public property (8 s MP4)](library-explicit-play-after.mp4).

Chromium 156.0.8078.79. Actual WebGL via SwiftShader, precompiled depth maps; not a static fallback. Standalone fixture: 1100 × 760, image 720 × 480 CSS pixels. Docs: 1440 × 1000. The pointer was outside the photo with no scroll or device tilt during idle observation. Each initial homepage preference and the standalone initial reduce state were observed for at least 16 seconds after ready. The clips are silent recordings trimmed and recompressed without changing playback speed or adding generated frames.

The baseline standalone fixture uses the upstream library source. The final standalone fixture imports the built `dist/define.mjs` on a blank page, with no docs app or library source preloaded. The recorded request list confirms this; this checks the distribution build that consumers will receive after release. No package was published.

## Measurements and reproduction

[Standalone before](library/before/results.json) / [after](library/after/results.json) include timestamps, selected preference, override, renderer, drawn-frame counts and coordinates. Initial reduce on the built package holds frames at 2 and coordinates at zero for the entire observation. The standalone initial-reduce photo screenshots differ before (mean absolute RGB difference 6.9821/255) and are pixel-identical after (0), confirming picture motion rather than a label-only change.

Runtime reduce freezes the last rendered sway position; resuming no-preference restarts sway. Explicit override resumes motion under reduce. An explicit idle none remains paused across a preference round trip, with frame count 528 unchanged. Hover still moves the picture and returns it to rest after release.

[Docs baseline samples](before-results.json) / [final samples](after-results.json), [baseline runtime selection samples](runtime-before.jsonl), and [final explicit-choice log](choices.log). The final log also checks that generated snippets include the boolean override and the fullscreen viewer retains it.

[Standalone browser script](library/browser.cjs) and [assertions](library/validate.py); [docs browser script](test.cjs) and [explicit-choice script](choices.cjs). Run the docs dev server on port 3000 at each revision. For the final standalone run, build the package first. The scripts use environment-specific Playwright and Chromium paths and output under `/workspace/motion-evidence`; adjust these paths on another machine. The standalone validator runs against the included sample layout without a browser.

## Validation

- [Initial regressions on the baseline](library/red-tests.log): 4 failures before implementation.
- [Targeted tests](library/targeted-tests.log): 28 passing tests across 3 files.
- [Full CI](ci-final.log): `pnpm_config_shell_emulator=false pnpm run ci`, exit 0, 13 test files / 103 tests passed.
- [Docs build](docs-build.log): `pnpm run docs:build`, exit 0. `git diff --check`: exit 0.
- [Browser assertions](library/browser-validation.log): passed for initial/runtime reduce, resuming, explicit play/pause, preserved hover and distribution-only import.

Installed pnpm was 11.25.0, while the repository declares 12.18.0 (download unavailable). The environment's default pnpm shell emulator rejects the existing build glob, so it was disabled for the unchanged CI command.

## Limits

The deployed site was not tested because the environment's proxy blocked it. Checks use the local upstream docs and built package. Hardware WebGPU and physical mobile devices remain untested. The override does not infer user activation; the application must enable it in response to the visitor's play action.
