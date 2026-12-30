/* Gravity Reborn — Atlas entry point for Cyanide native physics.
 *
 * Requires a Cyanide build that exposes the Gravity Reborn native bridge:
 * gravity_apply / gravity_stop / gravity_explosion / gravity_set_direction.
 * The native backend always excludes the Dock.
 */
(function () {
    if (typeof gravity_apply !== "function") {
        log("[Gravity Reborn] Native bridge unavailable. Update Cyanide before enabling this tweak.");
        return;
    }

    var ok = gravity_apply({
        magnitude: 1.0,
        bounce: 0.72,
        friction: 0.18,
        resistance: 0.35,
        angularResistance: 0.35,
        explosionForce: 1.0,
        allowsRotation: true
    });

    if (ok) {
        log("[Gravity Reborn] Home Screen physics enabled. Dock is excluded.");
    } else {
        log("[Gravity Reborn] Could not start physics. Check Cyanide/SpringBoard support.");
    }
})();
