# Gravity Reborn — Atlas

A Cyanide repository package for Home Screen icon physics.

## Package contents
- `repotweaks.json`: Cyanide repository feed.
- `GravityReborn.js`: repo script/loader notice.
- `gravityreborn.h` and `gravityreborn.m`: native backend adapted from the Gravity Lite implementation in Cyanide-terminus.
- `NATIVE-INTEGRATION.md`: required integration steps.

## Important
The JavaScript repository package alone cannot run the native physics backend.
The current Cyanide RepoTweaks JavaScript context does not expose a native
Gravity bridge. The native files must be added to a Cyanide source build and
wired to the package enabled state. Until then, the package is visible in
Sources but installing/running the JS does not animate icons.
