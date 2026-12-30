/*
 * Gravity Reborn — Atlas repository loader
 *
 * IMPORTANT:
 * Cyanide RepoTweaks executes JavaScript in an isolated JavaScriptCore
 * context. The current Cyanide source does not expose a native Gravity
 * bridge to third-party repo scripts. This file intentionally does not
 * pretend to move SpringBoard icons or call undocumented/private APIs.
 *
 * Install the matching native backend into a Cyanide build first:
 *   gravityreborn.m
 *   gravityreborn.h
 * Then wire the package's enabled state to
 * gravityreborn_apply_in_session() using GravityRebornConfig with
 * includeDock = false. See NATIVE-INTEGRATION.md.
 */
log("[Gravity Reborn] Repo script loaded.");
log("[Gravity Reborn] Native backend integration is required before physics can run.");
