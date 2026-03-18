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

export default function QuizScoreScreen() {
  const router = useRouter();
  const { score, total } = useLocalSearchParams();

  const scoreNum = parseInt(score) || 0;
  const totalNum = parseInt(total) || 0;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0C46C4" />

      {/* Header — matches Figma "ASK QUESTION" */}
      <View style={styles.header}>
        <View style={styles.headerTitleContainer}>
          <Ionicons name="help-circle" size={20} color="#FFFFFF" style={{ marginRight: 8 }} />
          <Text style={styles.headerTitle}>ASK QUESTION</Text>
        </View>
      </View>

      {/* Body — matches Figma layout exactly */}
      <View style={styles.content}>
        <Text style={styles.title}>Score</Text>

        <View style={styles.scoreContainer}>
          <Text style={styles.scoreLabel}>Score : {scoreNum}</Text>
          <Text style={styles.totalLabel}>Total: {totalNum}</Text>
        </View>

        {/* Buttons */}
        <View style={styles.buttonsContainer}>
          <TouchableOpacity
            style={styles.retakeButton}
            onPress={() => router.push("/students/quiz-start")}
          >
            <Text style={styles.retakeButtonText}>Retake Quiz</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.homeButton}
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
  container: { flex: 1, backgroundColor: "#FFFFFF" },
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
    paddingHorizontal: 40,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: "#333",
    marginBottom: 40,
  },
  scoreContainer: {
    alignItems: "center",
    marginBottom: 80,
    gap: 12,
  },
  scoreLabel: { fontSize: 20, fontWeight: "600", color: "#333" },
  totalLabel: { fontSize: 18, color: "#666" },
  buttonsContainer: { width: "100%", gap: 16 },
  retakeButton: {
    backgroundColor: "#0C46C4",
    borderRadius: 8,
    paddingVertical: 16,
    alignItems: "center",
  },
  retakeButtonText: { color: "#FFFFFF", fontSize: 16, fontWeight: "600" },
  homeButton: {
    backgroundColor: "#FFFFFF",
    borderWidth: 2,
    borderColor: "#0C46C4",
    borderRadius: 8,
    paddingVertical: 16,
    alignItems: "center",
  },
  homeButtonText: { color: "#0C46C4", fontSize: 16, fontWeight: "600" },
});