import {
  Image,
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  Alert,
} from "react-native";
import React, { useEffect, useState } from "react";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function QuizStartScreen() {
  const router = useRouter();
  const [questionCount, setQuestionCount] = useState(0);

  useEffect(() => {
    loadCount();
  }, []);

  const loadCount = async () => {
    try {
      const stored = await AsyncStorage.getItem("quizQuestions");
      if (stored) setQuestionCount(JSON.parse(stored).length);
    } catch (e) {}
  };

  const handleStart = () => {
    if (questionCount === 0) {
      Alert.alert("No questions", "There are no questions available yet.");
      return;
    }
    router.push("/students/quiz-question-flow");
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0C46C4" />

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerTitleContainer}>
          <Ionicons name="help-circle" size={20} color="#FFFFFF" style={{ marginRight: 8 }} />
          <Text style={styles.headerTitle}>ASK QUESTION</Text>
        </View>
      </View>

      {/* Body */}
      <View style={styles.content}>
        <Text style={styles.title}>Start Quiz</Text>

        <View style={styles.iconContainer}>
          <Image
            source={require("../../assets/Questions.png")}
            style={styles.quizIcon}
            resizeMode="contain"
          />
        </View>

        <Text style={styles.countText}>
          {questionCount} question{questionCount !== 1 ? "s" : ""} available
        </Text>

        <TouchableOpacity style={styles.startButton} onPress={handleStart}>
          <Text style={styles.startButtonText}>Start</Text>
        </TouchableOpacity>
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
  title: { fontSize: 20, fontWeight: "600", color: "#333", marginBottom: 40 },
  iconContainer: {
    width: 180,
    height: 180,
    marginBottom: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  quizIcon: { width: "100%", height: "100%" },
  countText: { fontSize: 14, color: "#999", marginBottom: 60 },
  startButton: {
    backgroundColor: "#0C46C4",
    borderRadius: 8,
    paddingVertical: 16,
    paddingHorizontal: 80,
  },
  startButtonText: { color: "#FFFFFF", fontSize: 18, fontWeight: "600" },
});