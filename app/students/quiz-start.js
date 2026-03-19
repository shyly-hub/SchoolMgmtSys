import {
  Image,
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  ScrollView,
  Alert,
} from "react-native";
import React, { useState, useEffect } from "react";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useTheme } from "../../themes/use-theme";

export default function QuizStartScreen() {
  const router = useRouter();
  const [questions, setQuestions] = useState([]);
  const [started, setStarted] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [answers, setAnswers] = useState([]);

  const theme = useTheme();
  const isDark = theme.current === "dark";

  useEffect(() => {
    loadQuestions();
  }, []);

  const loadQuestions = async () => {
    try {
      const stored = await AsyncStorage.getItem("quizQuestions");
      if (stored) setQuestions(JSON.parse(stored));
    } catch (e) {
      console.error(e);
    }
  };

  const handleStart = () => {
    if (questions.length === 0) {
      Alert.alert("No questions", "There are no questions available yet.");
      return;
    }
    setStarted(true);
    setCurrentIndex(0);
    setAnswers([]);
    setSelectedAnswer(null);
  };

  const handleNext = () => {
    if (selectedAnswer === null) return;
    const newAnswers = [...answers, selectedAnswer];
    if (currentIndex + 1 < questions.length) {
      setAnswers(newAnswers);
      setCurrentIndex(currentIndex + 1);
      setSelectedAnswer(null);
    } else {
      const score = newAnswers.filter(
        (ans, i) => ans === questions[i].correctIndex
      ).length;
      router.push({
        pathname: "/students/quiz-score",
        params: { score, total: questions.length },
      });
    }
  };

  if (!started) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: isDark ? "#121212" : "#FFFFFF" }]}>
        <StatusBar barStyle="light-content" backgroundColor="#0C46C4" />
        <View style={styles.header}>
          <View style={styles.headerTitleContainer}>
            <Ionicons name="help-circle" size={20} color="#FFFFFF" style={{ marginRight: 8 }} />
            <Text style={styles.headerTitle}>QUIZ</Text>
          </View>
        </View>
        <View style={styles.startContent}>
          <Text style={[styles.startTitle, { color: isDark ? "#FFFFFF" : "#333" }]}>Start Quiz</Text>
          <View style={styles.iconContainer}>
            <Image
              source={require("../../assets/Questions.png")}
              style={styles.quizIcon}
              resizeMode="contain"
            />
          </View>
          <Text style={[styles.countText, { color: isDark ? "#777" : "#999" }]}>
            {questions.length} question{questions.length !== 1 ? "s" : ""} available
          </Text>
          <TouchableOpacity style={styles.startButton} onPress={handleStart}>
            <Text style={styles.startButtonText}>Start</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const current = questions[currentIndex];
  const isLast = currentIndex + 1 === questions.length;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: isDark ? "#121212" : "#FFFFFF" }]}>
      <StatusBar barStyle="light-content" backgroundColor="#0C46C4" />
      <View style={styles.header}>
        <View style={styles.headerTitleContainer}>
          <Ionicons name="help-circle" size={20} color="#FFFFFF" style={{ marginRight: 8 }} />
          <Text style={styles.headerTitle}>QUIZ</Text>
        </View>
      </View>

      <View style={[styles.progressContainer, { backgroundColor: isDark ? "#1E1E1E" : "#F5F5F5" }]}>
        <Text style={[styles.progressText, { color: isDark ? "#AAA" : "#666" }]}>
          {currentIndex + 1} / {questions.length}
        </Text>
        <View style={[styles.progressTrack, { backgroundColor: isDark ? "#333" : "#E0E0E0" }]}>
          <View
            style={[
              styles.progressFill,
              { width: `${((currentIndex + 1) / questions.length) * 100}%` },
            ]}
          />
        </View>
      </View>

      <ScrollView style={styles.quizContent} contentContainerStyle={{ padding: 24 }}>
        <Text style={[styles.questionText, { color: isDark ? "#FFFFFF" : "#333" }]}>
          {current.text}
        </Text>

        <View style={styles.optionsContainer}>
          {current.options.map((option, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.optionButton,
                { backgroundColor: isDark ? "#1E1E1E" : "#FFFFFF" },
                selectedAnswer === index && styles.optionButtonSelected,
              ]}
              onPress={() => setSelectedAnswer(index)}
            >
              <Text
                style={[
                  styles.optionText,
                  selectedAnswer === index && styles.optionTextSelected,
                ]}
              >
                {option}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      <View style={[styles.bottomContainer, { borderTopColor: isDark ? "#333" : "#E0E0E0" }]}>
        <TouchableOpacity
          style={[
            styles.nextButton,
            selectedAnswer === null && styles.nextButtonDisabled,
          ]}
          onPress={handleNext}
          disabled={selectedAnswer === null}
        >
          <Text style={styles.nextButtonText}>
            {isLast ? "Finish & See Score" : "Next →"}
          </Text>
        </TouchableOpacity>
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
  startContent: { flex: 1, alignItems: "center", justifyContent: "center", paddingHorizontal: 40 },
  startTitle: { fontSize: 22, fontWeight: "700", marginBottom: 32 },
  iconContainer: { width: 160, height: 160, marginBottom: 16 },
  quizIcon: { width: "100%", height: "100%" },
  countText: { fontSize: 14, marginBottom: 48 },
  startButton: {
    backgroundColor: "#0C46C4",
    borderRadius: 8,
    paddingVertical: 16,
    paddingHorizontal: 80,
  },
  startButtonText: { color: "#FFFFFF", fontSize: 18, fontWeight: "600" },
  progressContainer: { paddingHorizontal: 24, paddingVertical: 12 },
  progressText: { fontSize: 13, marginBottom: 6, textAlign: "right" },
  progressTrack: { height: 6, borderRadius: 3, overflow: "hidden" },
  progressFill: { height: "100%", backgroundColor: "#0C46C4", borderRadius: 3 },
  quizContent: { flex: 1 },
  questionText: {
    fontSize: 20,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 36,
    lineHeight: 30,
  },
  optionsContainer: { gap: 14 },
  optionButton: {
    borderWidth: 2,
    borderColor: "#0C46C4",
    borderRadius: 8,
    paddingVertical: 16,
    paddingHorizontal: 20,
  },
  optionButtonSelected: { backgroundColor: "#0C46C4" },
  optionText: { fontSize: 16, color: "#0C46C4", textAlign: "center", fontWeight: "500" },
  optionTextSelected: { color: "#FFFFFF" },
  bottomContainer: { padding: 24, borderTopWidth: 1 },
  nextButton: {
    backgroundColor: "#0C46C4",
    borderRadius: 8,
    paddingVertical: 16,
    alignItems: "center",
  },
  nextButtonDisabled: { backgroundColor: "#CCCCCC" },
  nextButtonText: { color: "#FFFFFF", fontSize: 18, fontWeight: "600" },
});