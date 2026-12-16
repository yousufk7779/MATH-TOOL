/**
 * NEW DESIGN Profile: photo + name, saved only on this phone (no number, no registration, nothing
 * uploaded). The theme switch is only in the side menu.
 */
import React, { useEffect, useRef, useState } from "react";
import {
  Keyboard,
  ScrollView,
  StyleSheet,
  TextInput,
  View,
} from "react-native";
import Feather from "@expo/vector-icons/Feather";
import { useNavigation } from "@react-navigation/native";

import { FONT, PINK, accentText } from "@/new-design/theme";
import { useStore, profileStore, updateProfile } from "@/new-design/prefs";
import { showToast } from "@/new-design/toast";
import {
  choosePhoto,
  discardPhoto,
  removePhoto,
  savePhoto,
} from "@/new-design/photo";
import { Frame } from "@/new-design/Frame";
import {
  Avatar,
  PinkButton,
  Popup,
  Pressy,
  T,
  usePalette,
} from "@/new-design/ui";
import { useContentWidth } from "@/new-design/screens/TileScreen";

export default function ProfileScreen() {
  const p = usePalette();
  const profile = useStore(profileStore);
  const width = useContentWidth();
  const [askRemove, setAskRemove] = useState(false);
  // the photo just picked: shown at once, kept only when Save is pressed
  const [preview, setPreview] = useState<string | null>(null);
  const previewRef = useRef<string | null>(null);
  const savedRef = useRef(false);
  // leaving without Save: the picked photo is deleted again
  useEffect(
    () => () => {
      if (previewRef.current && !savedRef.current)
        discardPhoto(previewRef.current);
    },
    [],
  );
  const pick = async () => {
    const uri = await choosePhoto();
    if (!uri) return;
    if (previewRef.current) discardPhoto(previewRef.current);
    previewRef.current = uri;
    setPreview(uri);
  };

  return (
    <Frame themed label="My Profile">
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={{ width, alignItems: "center" }}>
          <Pressy
            onPress={pick}
            scaleTo={0.95}
            accessibilityLabel="Choose a photo"
          >
            <Avatar size={112} uri={preview} />
            <View style={[styles.cam, { borderColor: p.bg }]}>
              <Feather name="camera" size={15} color="#FFFFFF" />
            </View>
          </Pressy>
          {preview || profile.photo ? (
            <Pressy
              onPress={() => {
                // a photo picked but not saved yet: just drop it
                if (preview) {
                  discardPhoto(preview);
                  previewRef.current = null;
                  setPreview(null);
                } else setAskRemove(true);
              }}
              hitSlop={8}
              style={styles.remove}
            >
              <T size={12.5} weight="semi" color={p.text3}>
                Remove photo
              </T>
            </Pressy>
          ) : (
            <View style={styles.remove} />
          )}

          <View
            style={[
              styles.card,
              { backgroundColor: p.surface, borderColor: p.line },
            ]}
          >
            <T size={11} weight="bold" color={p.text3} style={styles.overline}>
              YOUR NAME
            </T>
            {/* keyed by the saved name, so a name read a moment late still shows */}
            <NameField
              key={profile.name}
              saved={profile.name}
              preview={preview}
              onSaved={() => (savedRef.current = true)}
            />
            <T size={12} color={p.text3} style={{ marginTop: 8 }}>
              Stays only on this phone; nothing is uploaded.
            </T>
          </View>
        </View>
      </ScrollView>
      {/* Remove photo: asks first; deletes the saved photo file, the name stays */}
      <Popup
        visible={askRemove}
        onClose={() => setAskRemove(false)}
        title="Remove your photo?"
      >
        <View style={styles.askRow}>
          <Pressy
            onPress={() => setAskRemove(false)}
            style={[styles.cancel, { borderColor: p.line }]}
            accessibilityLabel="Cancel"
          >
            <T weight="bold" size={15} color={p.text2}>
              Cancel
            </T>
          </Pressy>
          <PinkButton
            label="Remove"
            icon="trash-2"
            onPress={() => {
              setAskRemove(false);
              removePhoto();
            }}
            style={{ flex: 1 }}
          />
        </View>
      </Popup>
    </Frame>
  );
}

function NameField({
  saved,
  preview,
  onSaved,
}: {
  saved: string;
  /** a picked photo waiting for Save */
  preview: string | null;
  onSaved: () => void;
}) {
  const p = usePalette();
  const navigation = useNavigation<any>();
  const [name, setName] = useState(saved);
  const [hint, setHint] = useState(false);
  // Save: keep the name (the photo is kept as soon as it is picked), say so, and go back Home
  const save = async () => {
    Keyboard.dismiss();
    const n = name.trim();
    if (!n) {
      setHint(true);
      return;
    }
    await updateProfile({ name: n });
    if (preview) {
      await savePhoto(preview);
      onSaved();
    }
    showToast("Profile saved successfully");
    navigation.reset({ index: 0, routes: [{ name: "ClassSelector" }] });
  };
  return (
    <>
      <TextInput
        maxFontSizeMultiplier={1.15}
        value={name}
        onChangeText={(t) => {
          setName(t);
          if (hint) setHint(false);
        }}
        onSubmitEditing={save}
        placeholder="Type your name"
        placeholderTextColor={p.text3}
        maxLength={30}
        returnKeyType="done"
        style={[
          styles.input,
          { color: p.text, borderColor: p.line, backgroundColor: p.surface2 },
        ]}
      />
      {hint ? (
        <T size={12.5} color={accentText(p)} style={{ marginTop: 6 }}>
          Please type your name first.
        </T>
      ) : null}
      <PinkButton
        label="Save"
        icon="check"
        onPress={save}
        style={{ marginTop: 12 }}
      />
    </>
  );
}

const styles = StyleSheet.create({
  content: {
    flexGrow: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 22,
  },
  cam: {
    position: "absolute",
    right: 2,
    bottom: 2,
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 3,
    backgroundColor: PINK,
    alignItems: "center",
    justifyContent: "center",
  },
  askRow: { flexDirection: "row", gap: 10 },
  cancel: {
    flex: 1,
    height: 52,
    borderRadius: 26,
    borderWidth: 1.5,
    alignItems: "center",
    justifyContent: "center",
  },
  remove: { height: 30, justifyContent: "center", marginTop: 4 },
  card: {
    width: "100%",
    borderRadius: 20,
    borderWidth: 1,
    paddingHorizontal: 16,
    paddingVertical: 14,
    marginTop: 12,
  },
  overline: { letterSpacing: 1.2, marginBottom: 6 },
  input: {
    height: 48,
    borderRadius: 14,
    borderWidth: 1,
    paddingHorizontal: 14,
    fontFamily: FONT.semi,
    fontSize: 16,
  },
});
