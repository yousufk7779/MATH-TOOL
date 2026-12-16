/**
 * NEW DESIGN profile photo: picked from the gallery (square crop), copied into the app's own folder on
 * this phone, and remembered there. Never uploaded anywhere.
 */
import * as ImagePicker from "expo-image-picker";
import { File, Paths } from "expo-file-system";

import { profileStore, updateProfile } from "@/new-design/prefs";

function removeFile(uri?: string) {
  if (!uri) return;
  try {
    const f = new File(uri);
    if (f.exists) f.delete();
  } catch {
    // already gone
  }
}

/** Opens the system photo picker (square crop) and copies the photo into the app's own folder.
 * Returns its address, or null when nothing was picked. Not saved to the profile yet. */
export async function choosePhoto(): Promise<string | null> {
  try {
    const res = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.6,
    });
    if (res.canceled || !res.assets?.[0]?.uri) return null;
    const dest = new File(Paths.document, `jiguu-profile-${Date.now()}.jpg`);
    // copy() is asynchronous: the photo is shown only once the copy is really there
    await new File(res.assets[0].uri).copy(dest);
    return dest.uri;
  } catch {
    return null;
  }
}

/** Makes a chosen photo the profile photo (the old one is deleted) */
export async function savePhoto(uri: string) {
  const old = (await profileStore.load()).photo;
  await updateProfile({ photo: uri });
  if (old && old !== uri) removeFile(old);
}

/** Deletes a chosen photo that was not saved */
export const discardPhoto = (uri: string) => removeFile(uri);

/** Side menu: pick and save at once; returns true when a new photo was saved */
export async function pickPhoto(): Promise<boolean> {
  const uri = await choosePhoto();
  if (!uri) return false;
  await savePhoto(uri);
  return true;
}

export async function removePhoto() {
  const old = (await profileStore.load()).photo;
  await updateProfile({ photo: undefined });
  removeFile(old);
}
