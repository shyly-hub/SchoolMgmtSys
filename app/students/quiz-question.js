import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
} from "react-native";
import React, { useState, useEffect } from "react";
import { useRouter, useLocalSearchParams } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useTheme } from "../../themes/use-theme";

export default function QuizQuestionScreen() {
  const router = useRouter();
  const { questionId } = useLocalSearchParams();
  const [question, setQuestion] = useState(null);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(true);

  const theme = useTheme();
  const isDark = theme.current === "dark";

  useEffect(() => {
    loadQuestion();
  }, [questionId]);

  const loadQuestion = async () => {
    try {
      const stored = await AsyncStorage.getItem("quizQuestions");
      if (stored) {
        const all = JSON.parse(stored);
        const found = all.find((q) => q.id === questionId);
        setQuestion(found || null);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = () => {
    if (selectedAnswer === null) return;
    setSubmitted(true);
  };

  const isCorrect = submitted && selectedAnswer === question?.correctIndex;

  if (loading) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: isDark ? "#121212" : "#FFFFFF" }]}>
        <View style={styles.header}>
          <View style={styles.headerTitleContainer}>
            <Ionicons name="help-circle" size={20} color="#FFFFFF" style={{ marginRight: 8 }} />
            <Text style={styles.headerTitle}>QUESTION</Text>
          </View>
        </View>
        <View style={styles.centered}>
          <ActivityIndicator size="large" color="#0C46C4" />
        </View>
      </SafeAreaView>
    );
  }

  if (!question) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: isDark ? "#121212" : "#FFFFFF" }]}>
        <View style={styles.header}>
          <View style={styles.headerTitleContainer}>
            <Ionicons name="help-circle" size={20} color="#FFFFFF" style={{ marginRight: 8 }} />
            <Text style={styles.headerTitle}>QUESTION</Text>
          </View>
        </View>
        <View style={styles.centered}>
          <Text style={[styles.errorText, { color: isDark ? "#AAA" : "#999" }]}>Question not found.</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: isDark ? "#121212" : "#FFFFFF" }]}>
      <StatusBar barStyle="light-content" backgroundColor="#0C46C4" />
      <View style={styles.header}>
        <View style={styles.headerTitleContainer}>
          <Ionicons name="help-circle" size={20} color="#FFFFFF" style={{ marginRight: 8 }} />
          <Text style={styles.headerTitle}>QUESTION</Text>
        </View>
      </View>

      <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
        <Text style={[styles.questionText, { color: isDark ? "#FFFFFF" : "#333" }]}>{question.text}</Text>

        {submitted && (
          <View style={[styles.resultBanner, isCorrect ? styles.resultCorrect : styles.resultWrong]}>
            <Ionicons
              name={isCorrect ? "checkmark-circle" : "close-circle"}
              size={22} color="#FFFFFF" style={{ marginRight: 8 }}
            />
            <Text style={styles.resultText}>
              {isCorrect ? "Correct! Well done 🎉" : `Wrong! Correct answer: ${question.options[question.correctIndex]}`}
            </Text>
          </View>
        )}

        <View style={styles.optionsContainer}>
          {question.options.map((option, index) => {
            let optionStyle = [styles.optionButton, { backgroundColor: isDark ? "#1E1E1E" : "#FFFFFF" }];
            let textStyle = styles.optionText;

            if (submitted) {
              if (index === question.correctIndex) {
                optionStyle = [styles.optionButton, styles.optionCorrect];
                textStyle = { ...styles.optionText, ...styles.optionTextCorrect };
              } else if (index === selectedAnswer) {
                optionStyle = [styles.optionButton, styles.optionWrong];
                textStyle = { ...styles.optionText, ...styles.optionTextWrong };
              }
            } else if (selectedAnswer === index) {
              optionStyle = [styles.optionButton, styles.optionSelected];
              textStyle = { ...styles.optionText, ...styles.optionTextSelected };
            }

            return (
              <TouchableOpacity
                key={index}
                style={optionStyle}
                onPress={() => !submitted && setSelectedAnswer(index)}
                disabled={submitted}
              >
                <Text style={textStyle}>{option}</Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>

      <View style={[styles.bottomContainer, { borderTopColor: isDark ? "#333" : "#E0E0E0" }]}>
        {!submitted ? (
          <TouchableOpacity
            style={[styles.submitButton, selectedAnswer === null && styles.submitButtonDisabled]}
            onPress={handleSubmit}
            disabled={selectedAnswer === null}
          >
            <Text style={styles.submitButtonText}>Submit</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            style={[styles.backButton, { backgroundColor: isDark ? "#1E1E1E" : "#F5F5F5", borderColor: isDark ? "#444" : "#D0D0D0" }]}
            onPress={() => router.back()}
          >
            <Text style={styles.backButtonText}>← Back to Questions</Text>
          </TouchableOpacity>
        )}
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
  centered: { flex: 1, alignItems: "center", justifyContent: "center" },
  errorText: { fontSize: 16 },
  content: { flex: 1 },
  contentContainer: { padding: 24, paddingTop: 36 },
  questionText: { fontSize: 20, fontWeight: "700", textAlign: "center", marginBottom: 32, lineHeight: 30 },
  resultBanner: { flexDirection: "row", alignItems: "center", padding: 14, borderRadius: 10, marginBottom: 24 },
  resultCorrect: { backgroundColor: "#4CAF50" },
  resultWrong: { backgroundColor: "#F44336" },
  resultText: { color: "#FFFFFF", fontSize: 15, fontWeight: "600", flex: 1 },
  optionsContainer: { gap: 14 },
  optionButton: { borderWidth: 2, borderColor: "#0C46C4", borderRadius: 8, paddingVertical: 16, paddingHorizontal: 20 },
  optionSelected: { backgroundColor: "#0C46C4" },
  optionCorrect: { backgroundColor: "#E8F5E9", borderColor: "#4CAF50" },
  optionWrong: { backgroundColor: "#FFEBEE", borderColor: "#F44336" },
  optionText: { fontSize: 16, color: "#0C46C4", textAlign: "center", fontWeight: "500" },
  optionTextSelected: { color: "#FFFFFF" },
  optionTextCorrect: { color: "#2E7D32", fontWeight: "700" },
  optionTextWrong: { color: "#C62828", fontWeight: "700" },
  bottomContainer: { padding: 24, borderTopWidth: 1 },
  submitButton: { backgroundColor: "#0C46C4", borderRadius: 8, paddingVertical: 16, alignItems: "center" },
  submitButtonDisabled: { backgroundColor: "#CCCCCC" },
  submitButtonText: { color: "#FFFFFF", fontSize: 18, fontWeight: "600" },
  backButton: { borderRadius: 8, paddingVertical: 16, alignItems: "center", borderWidth: 1 },
  backButtonText: { color: "#0C46C4", fontSize: 16, fontWeight: "600" },
});