import React, { useEffect, useState } from "react";
import {
  Modal,
  View,
  Pressable,
  Image,
  ScrollView,
  Share,
  StyleSheet,
  useWindowDimensions,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Feather from "@expo/vector-icons/Feather";

import { ThemedText } from "@/components/ThemedText";
import { JiguuColors, Spacing, BorderRadius } from "@/constants/theme";
// NEW DESIGN trial: a light card in its light theme
import { ndStyles, ndText } from "@/new-design/lightStyles";
import { designStore } from "@/new-design/prefs";
import { ACCENT as ND_ACCENT } from "@/new-design/theme";

// Only shows the QR on screen: no saving to the gallery, so no photo/storage
// permission is needed (an earlier "Save QR" option was rejected by Play Store).
const qrImage = require("../../assets/images/jiguu-qr-code.png");

const PLAY_STORE_LINK =
  "https://play.google.com/store/apps/details?id=com.jiguu.mathtool";

export const handleShareLink = async () => {
  try {
    await Share.share({
      message: `Download JiGUU NCERT Solutions for free\n${PLAY_STORE_LINK}`,
    });
  } catch (error: any) {
    console.log("Error sharing app link: ", error?.message);
  }
};

interface ShareModalProps {
  visible: boolean;
  onClose: () => void;
}

export const ShareModal: React.FC<ShareModalProps> = ({ visible, onClose }) => {
  const [showQr, setShowQr] = useState(false);
  const { width, height } = useWindowDimensions();
  // big enough to scan, and the popup scrolls on short (landscape) screens
  const qrSize = Math.max(180, Math.min(width - 112, height - 300, 300));

  // always open on the two options
  useEffect(() => {
    if (visible) setShowQr(false);
  }, [visible]);

  const shareLink = () => {
    onClose();
    handleShareLink();
  };

  return (
    <Modal
      transparent
      visible={visible}
      animationType="fade"
      onRequestClose={onClose}
      statusBarTranslucent
    >
      <View style={styles.overlay}>
        <ScrollView
          contentContainerStyle={styles.scrollGrow}
          bounces={false}
          showsVerticalScrollIndicator={false}
        >
          {/* tap outside the card closes the popup */}
          <Pressable style={styles.scrollContent} onPress={onClose}>
            <Pressable onPress={() => {}}>
              <LinearGradient
                colors={
                  (designStore.get() === "new"
                    ? ND_ACCENT
                    : JiguuColors.primaryGradient) as any
                }
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.frame}
              >
                <View style={styles.card}>
                  <Pressable
                    style={styles.closeIcon}
                    onPress={onClose}
                    hitSlop={12}
                    accessibilityLabel="Close"
                  >
                    <Feather
                      name="x"
                      size={20}
                      color={ndText(JiguuColors.textSecondary)}
                    />
                  </Pressable>

                  {showQr ? (
                    <>
                      <ThemedText style={styles.title}>
                        Scan to Download
                      </ThemedText>
                      <ThemedText style={styles.subtitle}>
                        Point your phone camera at this code
                      </ThemedText>
                      <View style={styles.qrBox}>
                        <Image
                          source={qrImage}
                          style={{ width: qrSize, height: qrSize }}
                          resizeMode="contain"
                          accessibilityLabel="QR code to download JiGUU"
                        />
                      </View>
                      <Pressable
                        style={styles.secondaryButton}
                        onPress={() => setShowQr(false)}
                      >
                        <Feather
                          name="arrow-left"
                          size={16}
                          color={ndText(JiguuColors.textPrimary)}
                        />
                        <ThemedText style={styles.secondaryText}>
                          Back
                        </ThemedText>
                      </Pressable>
                    </>
                  ) : (
                    <>
                      <ThemedText style={styles.title}>Share JiGUU</ThemedText>
                      <ThemedText style={styles.subtitle}>
                        Help your friends study for free
                      </ThemedText>

                      <Pressable onPress={shareLink} style={styles.buttonWrap}>
                        <LinearGradient
                          colors={JiguuColors.gradients.blue.slice(0, 2) as any}
                          start={{ x: 0, y: 0 }}
                          end={{ x: 1, y: 0 }}
                          style={styles.button}
                        >
                          <Feather
                            name="share-2"
                            size={18}
                            color={JiguuColors.textPrimary}
                          />
                          <ThemedText style={styles.buttonText}>
                            Share Link
                          </ThemedText>
                        </LinearGradient>
                      </Pressable>

                      <Pressable
                        onPress={() => setShowQr(true)}
                        style={styles.buttonWrap}
                      >
                        <LinearGradient
                          colors={JiguuColors.gradients.pink.slice(0, 2) as any}
                          start={{ x: 0, y: 0 }}
                          end={{ x: 1, y: 0 }}
                          style={styles.button}
                        >
                          <Feather
                            name="grid"
                            size={18}
                            color={JiguuColors.textPrimary}
                          />
                          <ThemedText style={styles.buttonText}>
                            Show QR Code
                          </ThemedText>
                        </LinearGradient>
                      </Pressable>
                    </>
                  )}
                </View>
              </LinearGradient>
            </Pressable>
          </Pressable>
        </ScrollView>
      </View>
    </Modal>
  );
};

const darkStyles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.7)",
  },
  scrollGrow: {
    flexGrow: 1,
  },
  scrollContent: {
    flexGrow: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: Spacing.xl,
  },
  frame: {
    borderRadius: BorderRadius.md + 2,
    padding: 2,
  },
  card: {
    minWidth: 280,
    maxWidth: 380,
    backgroundColor: JiguuColors.surface,
    borderRadius: BorderRadius.md,
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing["2xl"],
    paddingBottom: Spacing.xl,
    alignItems: "center",
  },
  closeIcon: {
    position: "absolute",
    top: Spacing.md,
    right: Spacing.md,
    zIndex: 1,
  },
  title: {
    fontFamily: "NotoSans_700Bold",
    fontSize: 20,
    lineHeight: 28,
    color: JiguuColors.textPrimary,
    textAlign: "center",
  },
  subtitle: {
    fontFamily: "NotoSans_400Regular",
    fontSize: 14,
    lineHeight: 20,
    color: JiguuColors.textSecondary,
    textAlign: "center",
    marginTop: Spacing.xs,
    marginBottom: Spacing.lg,
  },
  buttonWrap: {
    alignSelf: "stretch",
    marginTop: Spacing.md,
  },
  button: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.sm,
    paddingVertical: Spacing.md + 2,
    borderRadius: BorderRadius.sm,
  },
  buttonText: {
    fontFamily: "NotoSans_700Bold",
    fontSize: 16,
    lineHeight: 22,
    color: JiguuColors.textPrimary,
  },
  qrBox: {
    backgroundColor: "#FFFFFF",
    borderRadius: BorderRadius.sm,
    padding: Spacing.md,
  },
  secondaryButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
    marginTop: Spacing.lg,
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.lg,
    borderRadius: BorderRadius.sm,
    borderWidth: 1,
    borderColor: JiguuColors.border,
  },
  secondaryText: {
    fontFamily: "NotoSans_600SemiBold",
    fontSize: 15,
    lineHeight: 20,
    color: JiguuColors.textPrimary,
  },
});
const styles = ndStyles(darkStyles, ["buttonText"]);
