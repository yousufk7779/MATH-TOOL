import React, { memo, useCallback, useState } from "react";
import {
  StyleSheet,
  View,
  ScrollView,
  Image,
  Linking,
  Alert,
  Pressable,
  Modal,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Feather from "@expo/vector-icons/Feather";
import { ScreenWrapper } from "@/components/ScreenWrapper";
import { ThemedText } from "@/components/ThemedText";
import {
  JiguuColors,
  Spacing,
  Typography,
  BorderRadius,
} from "@/constants/theme";

// @ts-ignore
import sameerPhoto from "../../assets/images/sameer-photo.jpg";
import { JiguuLogo } from "@/components/JiguuLogo";
import { useIsLandscape } from "@/hooks/useIsLandscape";
import { DesignSwitchRow } from "@/new-design/DesignSwitchRow"; // NEW DESIGN trial
// NEW DESIGN trial: the page title shows only in the new design's label line; no purple
import { useInNewDesign } from "@/new-design/frameContext";
import { ndStyles } from "@/new-design/lightStyles";
import { NdLogo } from "@/new-design/Logo";
import { usePalette } from "@/new-design/ui";

const OFFLINE_TITLE = "You're Currently Offline";
const OFFLINE_MESSAGE =
  "JiGUU works 100% offline for studying, but visiting external websites or sending emails requires an internet connection. Please turn on mobile data or Wi-Fi and try again.";

// one bright colour pair per section: header underline, card border and icons
const SECTION = {
  educator: ["#00C6FF", "#0072FF"],
  about: ["#FF4DA6", "#FFA64D"],
  why: ["#43E97B", "#38F9D7"],
  portals: ["#B06AB3", "#4568DC"],
  sources: ["#00F260", "#0575E6"],
  thanks: ["#FDC830", "#F37335"],
} as const;

// NEW DESIGN trial: Official Portals without purple
const ND_SECTION = { ...SECTION, portals: ["#FF5F6D", "#C62828"] } as const;

// "Why JiGUU?" points: icon, its colours, title and one short line
const FEATURES: {
  icon: string;
  colors: readonly [string, string];
  title: string;
  text: string;
}[] = [
  {
    icon: "📚",
    colors: ["#00C6FF", "#0072FF"],
    title: "Classes 7 to 12",
    text: "Every subject, aligned with JKBOSE & NCERT, including English and Urdu",
  },
  {
    icon: "📴",
    colors: ["#11998E", "#38EF7D"],
    title: "100% Offline & Ultra-Light",
    text: "Works smoothly even in zero-connectivity areas",
  },
  {
    icon: "🚫",
    colors: ["#FF416C", "#FF4B2B"],
    title: "Zero Ads, Zero Cost",
    text: "No login walls, no paywalls and no distractions",
  },
  {
    icon: "📝",
    colors: ["#F7971E", "#FFD200"],
    title: "Exam-Focused Content",
    text: "Concise notes, step-by-step solutions and chapter-wise MCQs",
  },
  {
    icon: "🔥",
    colors: ["#FFB300", "#FF1744"],
    title: "Daily Challenge",
    text: "10 fresh questions every day from your class, with a day streak",
  },
  {
    icon: "🎯",
    colors: ["#8E2DE2", "#4A00E0"],
    title: "Quizzes for Every Class",
    text: "Chapter-wise MCQs, a read-aloud voice and a result card with six levels",
  },
  {
    icon: "🔊",
    colors: ["#00B4DB", "#0083B0"],
    title: "Listen to Chapters",
    text: "Answers read aloud in the phone's own offline voice, in English and Urdu",
  },
  {
    icon: "⏱️",
    colors: ["#FF512F", "#DD2476"],
    title: "Exam Mode",
    text: "Timed tests, one minute per question, submitted when time is up",
  },
  {
    icon: "📕",
    colors: ["#EC008C", "#FC6767"],
    title: "My Mistake Book",
    text: "Every wrong answer is saved, so you can practise it until you get it right",
  },
  {
    icon: "⭐",
    colors: ["#FDC830", "#F37335"],
    title: "My Important Questions",
    text: "Star any question and revise them all in one place before exams",
  },
  {
    icon: "📊",
    colors: ["#43E97B", "#00A8A8"],
    title: "My Progress",
    text: "Your quiz scores for every subject, kept on your phone",
  },
  {
    icon: "🔍",
    colors: ["#2979FF", "#00B0FF"],
    title: "Smart Search",
    text: "Find any chapter, topic or question in a moment",
  },
  {
    icon: "🔠",
    colors: ["#E040FB", "#7B1FA2"],
    title: "Font Size A- / A+",
    text: "Make chapter text bigger or smaller for comfortable reading",
  },
  {
    icon: "🌟",
    colors: ["#F09819", "#EDDE5D"],
    title: "Global Learner Trust",
    text: "Rated 5.0 ★ on Google Play by learners across India and abroad",
  },
];

// NEW DESIGN trial: the two purple feature colours swapped
const ND_FEATURES = FEATURES.map((f) =>
  f.colors[0] === "#8E2DE2"
    ? { ...f, colors: ["#FF5F6D", "#C62828"] as const }
    : f.colors[0] === "#E040FB"
      ? { ...f, colors: ["#1DE9B6", "#00897B"] as const }
      : f,
);

// Lightweight connectivity check: a quick request to google.com with a short timeout.
async function isOnline(): Promise<boolean> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 4000);
  try {
    await fetch("https://www.google.com", {
      method: "HEAD",
      cache: "no-store",
      signal: controller.signal,
    });
    return true;
  } catch {
    return false;
  } finally {
    clearTimeout(timer);
  }
}

function AboutEducatorScreen() {
  // NEW DESIGN trial: purple colours swapped
  const nd = useInNewDesign();
  const pal = usePalette();
  const SECTION_C = nd ? ND_SECTION : SECTION;
  const FEATURES_C = nd ? ND_FEATURES : FEATURES;
  const [offlineVisible, setOfflineVisible] = useState(false);
  // landscape: the feature list in two columns
  const land = useIsLandscape();

  // Checks the connection first; opens the website or email app only when online.
  const openLink = useCallback(async (url: string) => {
    if (!(await isOnline())) {
      setOfflineVisible(true);
      return;
    }
    try {
      await Linking.openURL(url);
    } catch {
      Alert.alert(
        "Unable to open",
        url.startsWith("mailto:")
          ? `No email app found. Please write to ${url.slice(7)}.`
          : "This link could not be opened on your device.",
      );
    }
  }, []);

  return (
    <ScreenWrapper showBackButton>
      <Modal
        visible={offlineVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setOfflineVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <Card colors={SECTION_C.educator} style={styles.modalCard}>
            <ThemedText style={styles.modalTitle}>{OFFLINE_TITLE}</ThemedText>
            <ThemedText style={styles.modalMessage}>
              {OFFLINE_MESSAGE}
            </ThemedText>
            <Pressable
              style={[styles.modalButton, nd && { backgroundColor: "#E64DA8" }]}
              onPress={() => setOfflineVisible(false)}
              accessibilityRole="button"
            >
              <ThemedText style={styles.modalButtonText}>Got It</ThemedText>
            </Pressable>
          </Card>
        </View>
      </Modal>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* NEW DESIGN trial */}
        <DesignSwitchRow />
        {/* 1. About Educator */}
        <Section title="ABOUT EDUCATOR" colors={SECTION_C.educator}>
          <Card colors={SECTION_C.educator}>
            <LinearGradient
              colors={SECTION_C.educator as any}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.photoRing}
            >
              <View style={styles.photoContainer}>
                <Image
                  source={sameerPhoto}
                  style={styles.photo}
                  resizeMode="contain"
                />
              </View>
            </LinearGradient>
            <ThemedText style={styles.name}>Sameer Sir</ThemedText>
            <ThemedText style={styles.role}>
              {"Founder & Lead Educator, JiGUU EdTech\nTechnology Educator, Author and Mentor"}
            </ThemedText>
            <Divider colors={SECTION_C.educator} />
            <ThemedText style={styles.bodyText}>
              Sameer Sir (Sameer Khan / Sumeer Yousaf Khan) is a Technology
              Educator, Author and Mentor with over a decade of
              dedicated teaching and curriculum mentorship in Jammu & Kashmir's
              School Education Department. Known for his teaching philosophy of{" "}
              <ThemedText style={styles.italic}>
                "structural clarity and zero-fluff learning,"
              </ThemedText>{" "}
              he bridges classroom pedagogy with software engineering to make
              complex concepts simple, visual, and exam-ready.
            </ThemedText>
            <ThemedText style={[styles.bodyText, styles.paragraphGap]}>
              Beyond the classroom, he has authored 12 published books—ranging
              from JKBOSE & CBSE Class 11 and 12 Computer Science with Python
              textbooks to global guides on programming, competitive exams, and
              AI—reaching readers across 60+ countries.
            </ThemedText>
          </Card>
        </Section>

        {/* 2. About JiGUU */}
        <Section title="ABOUT JiGUU" colors={SECTION_C.about}>
          <Card colors={SECTION_C.about}>
            <View style={styles.logoCenter}>
              {/* NEW DESIGN trial: its logo (navy letters in the light theme) */}
              {nd ? (
                <NdLogo p={pal} height={60} />
              ) : (
                <JiguuLogo
                  size="medium"
                  showSubtitle
                  subtitleSuffix="Study Smarter"
                />
              )}
            </View>
            <Divider colors={SECTION_C.about} />
            <ThemedText style={styles.bodyText}>
              JiGUU is an ultra-lightweight, 100% offline, and completely free &
              ad-free Android learning platform designed for students of Classes
              7 to 12 (aligned with JKBOSE & NCERT curricula). As its chapters
              follow the NCERT textbooks, JiGUU is just as helpful for CBSE
              students.
            </ThemedText>
            <ThemedText style={[styles.bodyText, styles.paragraphGap]}>
              Built with a focus on clarity and consistency, JiGUU works without
              internet connectivity, sign-ups, or subscriptions—turning any
              smartphone into a distraction-free digital library with concise
              reference notes, step-by-step solved questions, crisp diagrams,
              and chapter-wise MCQs.
            </ThemedText>
          </Card>
        </Section>

        {/* 3. Why JiGUU? */}
        <Section title="WHY JiGUU?" colors={SECTION_C.why}>
          <Card colors={SECTION_C.why} tight>
            <View style={land ? styles.featureGrid : undefined}>
              {FEATURES_C.map((f, i) => (
                <FeatureRow
                  key={f.title}
                  {...f}
                  half={land}
                  last={i >= FEATURES_C.length - (land ? 2 : 1)}
                />
              ))}
            </View>
          </Card>
        </Section>

        {/* 4. Official Portals & Connect */}
        <Section title="OFFICIAL PORTALS & CONNECT" colors={SECTION_C.portals}>
          <Card colors={SECTION_C.portals} tight>
            <PortalLink
              icon="globe"
              colors={["#00C6FF", "#0072FF"]}
              label="Official EdTech & App Portal"
              value="www.jiguuedtech.com"
              onPress={() => openLink("https://www.jiguuedtech.com")}
            />
            <PortalLink
              icon="book-open"
              colors={["#FF4DA6", "#FFA64D"]}
              label="Author Profile & Books Library"
              value="www.sameersir.com"
              onPress={() => openLink("https://www.sameersir.com")}
            />
            <PortalLink
              icon="mail"
              colors={["#43E97B", "#00A8A8"]}
              label="Support & Guidance"
              value="support@jiguuedtech.com"
              onPress={() => openLink("mailto:support@jiguuedtech.com")}
              last
            />
          </Card>
        </Section>

        {/* 5. Disclaimer & Official Sources (Google Play: government information policy) */}
        <Section title="DISCLAIMER & SOURCES" colors={SECTION_C.sources}>
          <Card colors={SECTION_C.sources}>
            <ThemedText style={styles.bodyText}>
              JiGUU is an independent, private educational app made by JiGUU
              EdTech. It does not represent any government entity and is not
              affiliated with, endorsed by or connected to NCERT, CBSE, JKBOSE
              or any government body. All notes, solutions and MCQs are
              prepared independently by JiGUU for study practice.
            </ThemedText>
            <ThemedText style={[styles.bodyText, styles.paragraphGap]}>
              The syllabus and textbooks are published by these official
              bodies. Visit their websites for the original textbooks and
              official information:
            </ThemedText>
            <Divider colors={SECTION_C.sources} />
            <PortalLink
              icon="book"
              colors={["#F7971E", "#FFD200"]}
              label="NCERT Textbooks (Official)"
              value="ncert.nic.in/textbook.php"
              onPress={() => openLink("https://ncert.nic.in/textbook.php")}
            />
            <PortalLink
              icon="award"
              colors={["#00C6FF", "#0072FF"]}
              label="CBSE (Official Website)"
              value="www.cbse.gov.in"
              onPress={() => openLink("https://www.cbse.gov.in")}
            />
            <PortalLink
              icon="globe"
              colors={["#FF416C", "#FF4B2B"]}
              label="JKBOSE (Official Website)"
              value="jkbose.nic.in"
              onPress={() => openLink("https://jkbose.nic.in")}
              last
            />
          </Card>
        </Section>

        {/* 6. Note of Thanks */}
        <Section title="NOTE OF THANKS" colors={SECTION_C.thanks} last>
          <Card colors={SECTION_C.thanks}>
            <ThemedText style={styles.quoteMark}>“</ThemedText>
            <ThemedText style={styles.quoteText}>
              I am sincerely grateful to my students, fellow educators, and
              readers worldwide for their trust and encouragement. JiGUU was
              built with a simple belief: a student's location or internet
              access should never limit their right to quality education. Keep
              learning, stay curious, and give your best every day.
            </ThemedText>
            <ThemedText style={styles.signature}>— Sameer Sir</ThemedText>
          </Card>
        </Section>
      </ScrollView>
    </ScreenWrapper>
  );
}

type Pair = readonly [string, string] | readonly string[];

/** Centred section title with a short colour bar under it */
const Section = ({
  title,
  colors,
  last,
  children,
}: {
  title: string;
  colors: Pair;
  last?: boolean;
  children: React.ReactNode;
}) => (
  <View style={[styles.section, last && styles.sectionLast]}>
    <ThemedText style={styles.sectionHeader}>{title}</ThemedText>
    <LinearGradient
      colors={colors as any}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 0 }}
      style={styles.headerBar}
    />
    {children}
  </View>
);

/** Dark card inside a thin bright gradient border */
const Card = ({
  colors,
  tight,
  style,
  children,
}: {
  colors: Pair;
  tight?: boolean;
  style?: object;
  children: React.ReactNode;
}) => (
  <LinearGradient
    colors={colors as any}
    start={{ x: 0, y: 0 }}
    end={{ x: 1, y: 1 }}
    style={[styles.cardFrame, style]}
  >
    <View style={[styles.card, tight && styles.cardTight]}>{children}</View>
  </LinearGradient>
);

const Divider = ({ colors }: { colors: Pair }) => (
  <LinearGradient
    colors={colors as any}
    start={{ x: 0, y: 0 }}
    end={{ x: 1, y: 0 }}
    style={styles.divider}
  />
);

const FeatureRow = ({
  icon,
  colors,
  title,
  text,
  last,
  half,
}: {
  icon: string;
  colors: Pair;
  title: string;
  text: string;
  last?: boolean;
  half?: boolean;
}) => (
  <View style={[styles.row, half && styles.rowHalf, !last && styles.rowLine]}>
    <LinearGradient
      colors={colors as any}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.badge}
    >
      <ThemedText style={styles.badgeEmoji} maxFontSizeMultiplier={1.1}>
        {icon}
      </ThemedText>
    </LinearGradient>
    <View style={styles.rowBody}>
      <ThemedText style={styles.rowTitle}>{title}</ThemedText>
      <ThemedText style={styles.rowText}>{text}</ThemedText>
    </View>
  </View>
);

const PortalLink = ({
  icon,
  colors,
  label,
  value,
  onPress,
  last,
}: {
  icon: React.ComponentProps<typeof Feather>["name"];
  colors: Pair;
  label: string;
  value: string;
  onPress: () => void;
  last?: boolean;
}) => {
  const handlePress = useCallback(() => onPress(), [onPress]);
  return (
    <Pressable
      onPress={handlePress}
      accessibilityRole="link"
      accessibilityLabel={`${label}: ${value}`}
      style={({ pressed }) => [
        styles.row,
        !last && styles.rowLine,
        pressed && styles.rowPressed,
      ]}
    >
      <LinearGradient
        colors={colors as any}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.badge}
      >
        <Feather name={icon} size={20} color="#FFFFFF" />
      </LinearGradient>
      <View style={styles.rowBody}>
        <ThemedText style={styles.rowTitle}>{label}</ThemedText>
        <ThemedText style={styles.portalLink} numberOfLines={1}>
          {value}
        </ThemedText>
      </View>
      <Feather
        name="chevron-right"
        size={20}
        color={JiguuColors.textSecondary}
      />
    </Pressable>
  );
};

export default memo(AboutEducatorScreen);

const darkStyles = StyleSheet.create({
  scrollView: {
    flex: 1,
  },
  content: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.lg,
    paddingBottom: 100,
  },
  section: {
    marginBottom: Spacing["3xl"],
  },
  sectionLast: {
    marginBottom: 0,
  },
  sectionHeader: {
    ...Typography.h4,
    color: JiguuColors.textPrimary,
    textAlign: "center",
    // titles are written in capitals, all but the brand: "JiGUU" keeps its small i
    letterSpacing: 2,
    fontFamily: "NotoSans_700Bold",
  },
  headerBar: {
    alignSelf: "center",
    width: 56,
    height: 4,
    borderRadius: 2,
    marginTop: Spacing.xs + 2,
    marginBottom: Spacing.lg,
  },
  cardFrame: {
    borderRadius: BorderRadius.lg,
    padding: 1.5,
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  card: {
    backgroundColor: JiguuColors.surface,
    borderRadius: BorderRadius.lg - 1.5,
    padding: Spacing.xl,
  },
  // list cards: rows carry their own padding
  cardTight: {
    paddingVertical: Spacing.xs,
    paddingHorizontal: Spacing.lg,
  },
  photoRing: {
    width: 148,
    height: 148,
    borderRadius: 74,
    padding: 4,
    alignSelf: "center",
    marginBottom: Spacing.lg,
  },
  photoContainer: {
    flex: 1,
    borderRadius: 70,
    overflow: "hidden",
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
  },
  photo: {
    width: "100%",
    height: "100%",
  },
  logoCenter: {
    alignItems: "center",
  },
  name: {
    ...Typography.h3,
    color: JiguuColors.textPrimary,
    textAlign: "center",
    marginBottom: Spacing.xs,
    fontFamily: "NotoSans_700Bold",
  },
  role: {
    ...Typography.body,
    fontSize: 15,
    lineHeight: 23,
    color: "#4FC3F7",
    textAlign: "center",
    fontFamily: "NotoSans_600SemiBold",
    // small side buffer so Android never drops the last word of the centred line ("…Author and Mentor")
    paddingHorizontal: 4,
  },
  divider: {
    alignSelf: "center",
    width: "40%",
    height: 2,
    borderRadius: 1,
    opacity: 0.8,
    marginVertical: Spacing.lg,
  },
  bodyText: {
    ...Typography.body,
    color: JiguuColors.textSecondary,
    textAlign: "justify",
    lineHeight: 26,
    fontFamily: "NotoSans_400Regular",
  },
  paragraphGap: {
    marginTop: Spacing.md,
  },
  italic: {
    fontStyle: "italic",
  },
  // feature and portal rows: badge · text · (chevron)
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
    paddingVertical: Spacing.md + 2,
  },
  rowLine: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "rgba(255,255,255,0.12)",
  },
  featureGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  rowHalf: {
    width: "48%",
  },
  rowPressed: {
    opacity: 0.7,
  },
  badge: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  badgeEmoji: {
    fontSize: 20,
    lineHeight: 26,
  },
  rowBody: {
    flex: 1,
  },
  rowTitle: {
    fontFamily: "NotoSans_700Bold",
    fontSize: 15.5,
    lineHeight: 22,
    color: JiguuColors.textPrimary,
  },
  rowText: {
    fontFamily: "NotoSans_400Regular",
    fontSize: 14,
    lineHeight: 20,
    color: JiguuColors.textSecondary,
    marginTop: 1,
  },
  portalLink: {
    fontFamily: "NotoSans_400Regular",
    fontSize: 14.5,
    lineHeight: 21,
    color: JiguuColors.accent1,
    marginTop: 1,
  },
  quoteMark: {
    fontFamily: "NotoSans_700Bold",
    fontSize: 56,
    lineHeight: 56,
    color: "#FDC830",
    marginBottom: -Spacing.md,
  },
  quoteText: {
    ...Typography.body,
    color: JiguuColors.textSecondary,
    textAlign: "justify",
    fontStyle: "italic",
    lineHeight: 28,
    marginBottom: Spacing.lg,
    fontFamily: "NotoSans_400Regular",
  },
  signature: {
    ...Typography.h4,
    color: "#FDC830",
    textAlign: "right",
    fontFamily: "NotoSans_700Bold",
  },
  // offline popup: same gradient-bordered card, centred over a dimmed screen
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.65)",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: Spacing.xl,
  },
  modalCard: {
    width: "100%",
    maxWidth: 420,
  },
  modalTitle: {
    ...Typography.h4,
    color: JiguuColors.textPrimary,
    fontFamily: "NotoSans_700Bold",
    marginBottom: Spacing.md,
  },
  modalMessage: {
    ...Typography.body,
    color: JiguuColors.textSecondary,
    textAlign: "justify",
    lineHeight: 26,
    fontFamily: "NotoSans_400Regular",
    marginBottom: Spacing.xl,
  },
  modalButton: {
    alignSelf: "flex-end",
    backgroundColor: JiguuColors.accent1,
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.xl,
    borderRadius: BorderRadius.md,
  },
  modalButtonText: {
    ...Typography.body,
    color: "#0B0F1A",
    fontFamily: "NotoSans_700Bold",
  },
});
// NEW DESIGN trial: a light copy in the new design's light theme
const styles = ndStyles(darkStyles, ["modalButtonText"]);
