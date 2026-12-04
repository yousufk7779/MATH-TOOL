import { useEffect } from "react";
import { Alert, Linking, Platform } from "react-native";
import Constants from "expo-constants";

const PACKAGE_NAME = "com.jiguu.mathtool";
const STORE_PAGE = `https://play.google.com/store/apps/details?id=${PACKAGE_NAME}&hl=en`;

/**
 * "New Update Available" popup: a few seconds after the app opens, reads the version live on the
 * Google Play page and, if it is newer than this app's version (app.json "version"), offers to
 * open the store. Android only; with no internet it simply does nothing.
 *
 * The Play page is the only source: the old backend check answered with package.json's "1.0.0",
 * and whenever that server replied, the Play check was skipped and no popup could ever appear.
 */
export const useUpdateCheck = () => {
  useEffect(() => {
    if (Platform.OS !== "android") return;

    const checkVersion = async () => {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 10000);
      try {
        const currentVersion = Constants.expoConfig?.version || "1.0.0";

        const response = await fetch(STORE_PAGE, { signal: controller.signal });
        if (!response.ok) return;
        const text = await response.text();

        // the version is in the page's data as [[["1.0.20"]]
        const match = text.match(/\[\[\["(\d+\.\d+\.\d+)"\]\]/);
        const latestVersion = match ? match[1] : null;

        if (latestVersion && isVersionNewer(currentVersion, latestVersion)) {
          showUpdateAlert(latestVersion);
        }
      } catch (error) {
        console.log("Update check failed:", error);
      } finally {
        clearTimeout(timeout);
      }
    };

    // after the first screen is up, so the check never slows the app's start
    const timer = setTimeout(checkVersion, 2000);
    return () => clearTimeout(timer);
  }, []);
};

const isVersionNewer = (current: string, latest: string) => {
  const c = current.split(".").map(Number);
  const l = latest.split(".").map(Number);

  for (let i = 0; i < 3; i++) {
    if ((l[i] || 0) > (c[i] || 0)) return true;
    if ((l[i] || 0) < (c[i] || 0)) return false;
  }
  return false;
};

const showUpdateAlert = (latestVersion: string) => {
  Alert.alert(
    "New Update Available",
    `A new version (${latestVersion}) of the app is available. Please update now to get the latest features.`,
    [
      { text: "Later", style: "cancel" },
      {
        text: "Update Now",
        onPress: () => {
          Linking.openURL(`market://details?id=${PACKAGE_NAME}`).catch(() => {
            Linking.openURL(
              `https://play.google.com/store/apps/details?id=${PACKAGE_NAME}`,
            );
          });
        },
      },
    ],
    { cancelable: true },
  );
};
