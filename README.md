# Reduced-motion rendering evidence

Baseline: `8546ae7878b6ceca7bfcd83f2e982d4020710b63` (upstream main).
Fix: `33fcfee7c81d287c39959d82fb90f45928412228`.

Chromium 156.0.8078.79, 1440 × 1000, headless; actual WebGL via SwiftShader, precompiled depth maps. No input during observation: pointer outside image, no scroll or device tilt. Each homepage preference was observed for at least 16 seconds after ready. Playground default idle was observed separately for 8 seconds.

The MP4s are silent recordings of the actual local docs at those revisions, trimmed and recompressed for review. Homepage clips are 18 seconds, Playground clips 8 seconds. No interpolated or reconstructed frames were added.

| Scene (`reduce`) | Before | After |
| --- | --- | --- |
| Homepage | [18 s MP4](home-reduce-before.mp4) | [18 s MP4](home-reduce-after.mp4) |
| Playground default | [8 s MP4](playground-reduce-before.mp4) | [8 s MP4](playground-reduce-after.mp4) |

Before/after results record effective props, selected image, renderer, rendered-frame count, and motion coordinates. Separate runtime JSONL samples avoid treating a carousel that was already stopped during a slow image load as proof of reduced-motion handling. After switching from no-preference to reduce, the baseline advances through photos; the fix remains on the original photo for 16 seconds.

The explicit-choice log verifies that clicking sway still moves the rendered picture under reduce, survives a preference round trip, and clicking none settles and stops drawing. The library default is none; sway was the website default without a user choice.

## Reproduce

Run the docs with `pnpm -C docs dev --host 0.0.0.0 --port 3000` at each revision. The supplied standalone scripts use the environment's installed Playwright and `/usr/bin/chromium`; adjust those machine-specific paths before running elsewhere. `test.cjs` accepts an output label such as before/after. Output paths are under `/workspace/motion-evidence`.

## Validation

`pnpm_config_shell_emulator=false pnpm run ci`: exit 0, 12 test files, 97 passing tests. The environment's default pnpm shell emulator rejects the existing unquoted build glob. No project script was changed. Installed pnpm: 11.25.0; declared pnpm: 12.18.0 (download unavailable).

`pnpm run docs:build` and `git diff --check`: exit 0.

## Limits

The official deployment was blocked by the environment's proxy (CONNECT 403 / ERR_TUNNEL_CONNECTION_FAILED). These are local renders of the exact upstream code, not deployment verification. Hardware WebGPU, physical-device tilt and mobile touch are untested. The homepage has no visible play/pause toggle; manual selection is the existing stop action used in testing. One no-preference slow-load sequence stopped rotation before the media switch; the independent runtime test covers the switch from an actively playing state. Default idle changes can briefly settle through existing smoothing; explicit choices keep the library's existing behavior.
