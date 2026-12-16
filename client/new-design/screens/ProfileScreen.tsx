/**
 * NEW DESIGN Profile: photo + name, saved only on this phone (no number, no registration, nothing
 * uploaded), and the Light theme switch.
 */
import React, { useState } from "react";
import {
  Keyboard,
  ScrollView,
  StyleSheet,
  TextInput,
  View,
} from "react-native";
import Feather from "@expo/vector-icons/Feather";

import { FONT, PINK } from "@/new-design/theme";
import { useStore, profileStore } from "@/new-design/prefs";
import { pickPhoto, removePhoto } from "@/new-design/photo";
import { ThemeRow } from "@/new-design/Settings";
import { Frame } from "@/new-design/Frame";
import { Avatar, PinkButton, Pressy, T, usePalette } from "@/new-design/ui";
import { useContentWidth } from "@/new-design/screens/TileScreen";

export default function ProfileScreen() {
  const p = usePalette();
  const profile = useStore(profileStore);
  const width = useContentWidth();

  return (
    <Frame themed label="My Profile">
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={{ width, alignItems: "center" }}>
          <Pressy
            onPress={() => pickPhoto()}
            scaleTo={0.95}
            accessibilityLabel="Choose a photo"
          >
            <Avatar size={112} />
            <View style={[styles.cam, { borderColor: p.bg }]}>
              <Feather name="camera" size={15} color="#FFFFFF" />
            </View>
          </Pressy>
          {profile.photo ? (
            <Pressy onPress={removePhoto} hitSlop={8} style={styles.remove}>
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
            <NameField key={profile.name} saved={profile.name} />
            <T size={12} color={p.text3} style={{ marginTop: 8 }}>
              Your photo and name stay only on this phone. Nothing is uploaded.
            </T>
          </View>

          <View
            style={[
              styles.card,
              { backgroundColor: p.surface, borderColor: p.line },
            ]}
          >
            <T size={11} weight="bold" color={p.text3} style={styles.overline}>
              PREFERENCES
            </T>
            <ThemeRow />
          </View>
        </View>
      </ScrollView>
    </Frame>
  );
}

function NameField({ saved }: { saved: string }) {
  const p = usePalette();
  const [name, setName] = useState(saved);
  const save = () => {
    const n = name.trim();
    if (n !== saved) profileStore.set({ ...profileStore.get(), name: n });
  };
  return (
    <>
      <TextInput
        value={name}
        onChangeText={setName}
        onBlur={save}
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
      <PinkButton
        label="Save"
        icon="check"
        onPress={() => {
          Keyboard.dismiss();
          save();
        }}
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
