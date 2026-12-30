# Source notes

The native implementation is derived from the `gravitylite.m` and `gravitylite.h` files supplied in the Cyanide source archive for this project. The exported symbols and config type were renamed to the Gravity Reborn namespace. The implementation retains dependencies on Cyanide's remote Objective-C / TaskRop infrastructure and is not standalone.

The Dock exclusion is controlled by `GravityRebornConfig.includeDock`; the integration must set it to `false`. This is not a guarantee until the native host path and iOS-specific list discovery are built and tested.
