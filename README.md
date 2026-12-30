# Gravity Reborn

Atlas source package for Gravity Reborn, based on the native Gravity Lite implementation included in Cyanide.

**Important:** the repository feed installs/runs JavaScript only. The Objective-C files in this repository are source code for integrating the native backend into a Cyanide build; they are not compiled by the repository feed and cannot be activated by installing this JavaScript package alone.

## Features targeted
- Home Screen icon physics: gravity, collisions, bounce and rotation.
- Dock excluded (`includeDock = false`).
- Gravity direction can be updated by the host integration (for device-motion control).

## Files
- `repotweaks.json`: Cyanide repository feed.
- `GravityReborn.js`: JavaScript package entry point (status/notice only until native bridge integration exists).
- `gravityreborn.m/.h`: native backend source adapted from Cyanide's `gravitylite.m/.h`.
- `NATIVE-INTEGRATION.md`: integration and build notes.

No iOS 27.0 / build 24A435 compatibility claim is made until compiled and tested on-device.
