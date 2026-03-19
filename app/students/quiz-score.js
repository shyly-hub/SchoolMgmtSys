import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
} from "react-native";
import React from "react";
import { useRouter, useLocalSearchParams } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "../../themes/use-theme";

export default function QuizScoreScreen() {
  const theme = useTheme();
  const isDark = theme.current === "dark";
  const router = useRouter();
  const { score, total } = useLocalSearchParams();

  const scoreNum = parseInt(score) || 0;
  const totalNum = parseInt(total) || 0;
  const percentage = totalNum > 0 ? Math.round((scoreNum / totalNum) * 100) : 0;
  const wrong = totalNum - scoreNum;

  const getMessage = () => {
    if (percentage === 100) return "Perfect score! 🎉";
    if (percentage >= 80) return "Excellent work! 👏";
    if (percentage >= 60) return "Good job! Keep it up 👍";
    if (percentage >= 40) return "Keep practicing! 💪";
    return "Don't give up! Try again 🙏";
  };

  const getColor = () => {
    if (percentage >= 80) return "#4CAF50";
    if (percentage >= 60) return "#FF9800";
    return "#F44336";
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: isDark ? "#121212" : "#FFFFFF" }]}>
      <StatusBar barStyle="light-content" backgroundColor="#0C46C4" />

      <View style={styles.header}>
        <View style={styles.headerTitleContainer}>
          <Ionicons name="trophy" size={20} color="#FFFFFF" style={{ marginRight: 8 }} />
          <Text style={styles.headerTitle}>QUIZ SCORE</Text>
        </View>
      </View>

      <View style={styles.content}>
        <Text style={[styles.title, { color: isDark ? "#FFFFFF" : "#333" }]}>Score</Text>

        {/* Score circle */}
        <View style={[styles.scoreCircle, { borderColor: getColor() }]}>
          <Text style={[styles.scoreNumber, { color: getColor() }]}>
            {scoreNum}/{totalNum}
          </Text>
          <Text style={[styles.scorePercent, { color: getColor() }]}>
            {percentage}%
          </Text>
        </View>

        {/* Stats */}
        <View style={[styles.statsRow, { backgroundColor: isDark ? "#1E1E1E" : "#F5F5F5" }]}>
          <View style={styles.statBox}>
            <Ionicons name="checkmark-circle" size={28} color="#4CAF50" />
            <Text style={[styles.statNumber, { color: isDark ? "#FFFFFF" : "#333" }]}>{scoreNum}</Text>
            <Text style={[styles.statLabel, { color: isDark ? "#AAA" : "#999" }]}>Correct</Text>
          </View>
          <View style={[styles.statDivider, { backgroundColor: isDark ? "#333" : "#E0E0E0" }]} />
          <View style={styles.statBox}>
            <Ionicons name="close-circle" size={28} color="#F44336" />
            <Text style={[styles.statNumber, { color: isDark ? "#FFFFFF" : "#333" }]}>{wrong}</Text>
            <Text style={[styles.statLabel, { color: isDark ? "#AAA" : "#999" }]}>Wrong</Text>
          </View>
          <View style={[styles.statDivider, { backgroundColor: isDark ? "#333" : "#E0E0E0" }]} />
          <View style={styles.statBox}>
            <Ionicons name="list" size={28} color="#0C46C4" />
            <Text style={[styles.statNumber, { color: isDark ? "#FFFFFF" : "#333" }]}>{totalNum}</Text>
            <Text style={[styles.statLabel, { color: isDark ? "#AAA" : "#999" }]}>Total</Text>
          </View>
        </View>

        <Text style={[styles.message, { color: isDark ? "#AAA" : "#666" }]}>{getMessage()}</Text>

        {/* Buttons */}
        <View style={styles.buttonsContainer}>
          <TouchableOpacity
            style={styles.retakeButton}
            onPress={() => router.push("/students/quiz-start")}
          >
            <Text style={styles.retakeButtonText}>Retake Quiz</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.homeButton, { backgroundColor: isDark ? "#121212" : "#FFFFFF" }]}
            onPress={() => router.push("/students")}
          >
            <Text style={styles.homeButtonText}>Back to Home</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    backgroundColor: "#0C46C4",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  headerTitleContainer: { flexDirection: "row", alignItems: "center" },
  headerTitle: { fontSize: 18, fontWeight: "700", color: "#FFFFFF", letterSpacing: 1 },
  content: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 32,
  },
  title: { fontSize: 28, fontWeight: "700", marginBottom: 32 },
  scoreCircle: {
    width: 160,
    height: 160,
    borderRadius: 80,
    borderWidth: 6,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 32,
  },
  scoreNumber: { fontSize: 36, fontWeight: "700" },
  scorePercent: { fontSize: 18, fontWeight: "600" },
  statsRow: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    width: "100%",
  },
  statBox: { flex: 1, alignItems: "center", gap: 4 },
  statDivider: { width: 1, height: 50 },
  statNumber: { fontSize: 22, fontWeight: "700" },
  statLabel: { fontSize: 12 },
  message: { fontSize: 16, textAlign: "center", marginBottom: 40 },
  buttonsContainer: { width: "100%", gap: 12 },
  retakeButton: {
    backgroundColor: "#0C46C4",
    borderRadius: 8,
    paddingVertical: 16,
    alignItems: "center",
  },
  retakeButtonText: { color: "#FFFFFF", fontSize: 16, fontWeight: "600" },
  homeButton: {
    borderWidth: 2,
    borderColor: "#0C46C4",
    borderRadius: 8,
    paddingVertical: 16,
    alignItems: "center",
  },
  homeButtonText: { color: "#0C46C4", fontSize: 16, fontWeight: "600" },
});