const { withAndroidManifest } = require("@expo/config-plugins");

module.exports = function withWakeLock(config) {
  return withAndroidManifest(config, (config) => {
    const manifest = config.modResults.manifest;
    const permissions = manifest["uses-permission"] ?? [];

    const hasWakeLock = permissions.some(
      (p) => p.$?.["android:name"] === "android.permission.WAKE_LOCK",
    );

    if (!hasWakeLock) {
      permissions.push({
        $: { "android:name": "android.permission.WAKE_LOCK" },
      });
      manifest["uses-permission"] = permissions;
    }

    return config;
  });
};
