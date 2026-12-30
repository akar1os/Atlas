# Native integration required

The Atlas repository format used by Cyanide downloads and runs JavaScript
files. It does not compile Objective-C `.m` files or load native dylibs.
The supplied `gravityreborn.m/.h` are therefore source files for a Cyanide
build integration, not an installable native tweak by themselves.

## Backend API
The backend exports:
- `gravityreborn_apply_in_session(GravityRebornConfig config)`
- `gravityreborn_stop_in_session()`
- `gravityreborn_explosion_in_session(double force)`
- `gravityreborn_update_gravity_angle_in_session(double angle, double magnitude)`
- `gravityreborn_forget_remote_state()`

When applying, create a config with:
- `includeDock = false` (Dock excluded)
- `allowsRotation = true`
- `magnitude`, `bounce`, `friction`, `resistance`,
  `angularResistance`, and `explosionForce` set to validated values.

## Build steps
1. Add `gravityreborn.m` to the Cyanide Xcode target that already compiles
   `gravitylite.m`.
2. Ensure `gravityreborn.h` is in the target's header search path.
3. Add a native activation path in Cyanide's RepoTweaks/QuickLoader flow:
   recognize the exact package ID `akar1os.gravity.reborn` from the Atlas
   source URL, and call `gravityreborn_apply_in_session(config)` when enabled.
4. Call `gravityreborn_stop_in_session()` when disabled/uninstalled.
5. Keep `includeDock = false`; the backend's own list-view discovery and
   snapshot selection must also be reviewed to ensure only the Home Screen
   root list is selected on the target iOS build.
6. Build and test on a spare/test device first. Keep a recovery path to
   disable the package if SpringBoard becomes unstable.

## Compatibility warning
The source archive identifies the user's device as iPhone 15 Pro Max / iOS
27.0 / build 24A435, but this backend has not been compiled or runtime-tested
against that OS build. SpringBoard private APIs can change between releases.
Do not treat this source package as a tested or installable binary.
