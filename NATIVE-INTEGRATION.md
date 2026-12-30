# Native integration required

Cyanide repository feeds download and execute JavaScript. They do not compile Objective-C `.m` files or load a native dylib. Therefore installing this Atlas package alone does not activate physics.

## Adapted backend
`gravityreborn.m/.h` are a renamed API adaptation of Cyanide's `Cyanide/tweaks/gravitylite.m/.h`. The backend uses Cyanide internal headers and remote-call infrastructure; it must be built inside the matching Cyanide source tree, not compiled as a standalone file from this repository.

## Exported API
- `gravityreborn_apply_in_session(GravityRebornConfig config)`
- `gravityreborn_stop_in_session()`
- `gravityreborn_explosion_in_session(double force)`
- `gravityreborn_update_gravity_angle_in_session(double angle, double magnitude)`
- `gravityreborn_forget_remote_state()`

For Home Screen only, set `config.includeDock = false`. Set `config.allowsRotation = true`; validate all numeric settings before passing them to the backend.

## Required Cyanide-side work
1. Add `gravityreborn.m` to the Cyanide Xcode target that already builds the corresponding Gravity Lite implementation, or replace the old implementation after preserving any other callers.
2. Add the header to the target's header search path. Its imports (`remote_objc.h`, `sb_walk.h`, `../TaskRop/RemoteCall.h`, and `../LogTextView.h`) must resolve in the Cyanide source tree.
3. Add an explicit native activation/deactivation path in Cyanide's trusted native code. A repo JavaScript script cannot call these C functions with the current bridge.
4. Make activation use `includeDock = false`; audit the list-view selection for the target OS so only Home Screen icons are included.
5. Build with the matching Xcode/toolchain and test on a spare device. Keep a recovery path to disable the feature if SpringBoard becomes unstable.

## Compatibility
Not compiled or runtime-tested on iPhone 15 Pro Max, iOS 27.0, build 24A435. SpringBoard private APIs can change and may crash or respring the device.
