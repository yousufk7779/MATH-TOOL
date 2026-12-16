/**
 * NEW DESIGN profile photo: picked from the gallery (square crop), copied into the app's own folder on
 * this phone, and remembered there. Never uploaded anywhere.
 */
import * as ImagePicker from "expo-image-picker";
import { File, Paths } from "expo-file-system";

import { profileStore } from "@/new-design/prefs";

function removeFile(uri?: string) {
  if (!uri) return;
  try {
    const f = new File(uri);
    if (f.exists) f.delete();
  } catch {
    // already gone
  }
}

/** Opens the gallery; returns true when a new photo was saved */
export async function pickPhoto(): Promise<boolean> {
  try {
    const res = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.6,
    });
    if (res.canceled || !res.assets?.[0]?.uri) return false;
    const dest = new File(Paths.document, `jiguu-profile-${Date.now()}.jpg`);
    new File(res.assets[0].uri).copy(dest);
    const old = profileStore.get().photo;
    profileStore.set({ ...profileStore.get(), photo: dest.uri });
    removeFile(old);
    return true;
  } catch {
    return false;
  }
}

export function removePhoto() {
  const old = profileStore.get().photo;
  profileStore.set({ ...profileStore.get(), photo: undefined });
  removeFile(old);
}
