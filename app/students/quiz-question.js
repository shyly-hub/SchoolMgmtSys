import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  ScrollView,
  Alert,
  ActivityIndicator,
} from "react-native";
import React, { useState, useEffect } from "react";
import { useRouter, useLocalSearchParams } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function QuizQuestionScreen() {
  const router = useRouter();
  const { questionId } = useLocalSearchParams();
  const [question, setQuestion] = useState(null);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [loading, setLoading] = useState(true);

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
    if (selectedAnswer === null) {
      Alert.alert("Select an answer", "Please choose an option before submitting.");
      return;
    }
    const isCorrect = selectedAnswer === question.correctIndex;
    Alert.alert(
      isCorrect ? "✅ Correct!" : "❌ Wrong",
      isCorrect
        ? "Great job!"
        : `Correct answer: ${question.options[question.correctIndex]}`,
      [{ text: "OK", onPress: () => router.back() }]
    );
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <View style={styles.headerTitleContainer}>
            <Ionicons name="help-circle" size={20} color="#FFFFFF" style={{ marginRight: 8 }} />
            <Text style={styles.headerTitle}>ASK QUESTION</Text>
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
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <View style={styles.headerTitleContainer}>
            <Ionicons name="help-circle" size={20} color="#FFFFFF" style={{ marginRight: 8 }} />
            <Text style={styles.headerTitle}>ASK QUESTION</Text>
          </View>
        </View>
        <View style={styles.centered}>
          <Text style={styles.errorText}>Question not found.</Text>
        </View>
      </SafeAreaView>
    );
  }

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

      <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
        {/* Question text — centered like Figma */}
        <Text style={styles.questionText}>{question.text}</Text>

        {/* 4 Options — each unique to this question */}
        <View style={styles.optionsContainer}>
          {question.options.map((option, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.optionButton,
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

      {/* Submit Button */}
      <View style={styles.bottomContainer}>
        <TouchableOpacity
          style={[
            styles.submitButton,
            selectedAnswer === null && styles.submitButtonDisabled,
          ]}
          onPress={handleSubmit}
        >
          <Text style={styles.submitButtonText}>Submit</Text>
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
  centered: { flex: 1, alignItems: "center", justifyContent: "center" },
  errorText: { fontSize: 16, color: "#999" },
  content: { flex: 1 },
  contentContainer: { padding: 24, paddingTop: 40 },
  questionText: {
    fontSize: 18,
    fontWeight: "600",
    color: "#333",
    textAlign: "center",
    marginBottom: 48,
    lineHeight: 28,
  },
  optionsContainer: { gap: 16 },
  optionButton: {
    borderWidth: 2,
    borderColor: "#0C46C4",
    borderRadius: 8,
    paddingVertical: 16,
    paddingHorizontal: 20,
    backgroundColor: "#FFFFFF",
  },
  optionButtonSelected: { backgroundColor: "#0C46C4" },
  optionText: {
    fontSize: 15,
    color: "#0C46C4",
    textAlign: "center",
    fontWeight: "500",
  },
  optionTextSelected: { color: "#FFFFFF" },
  bottomContainer: {
    padding: 24,
    borderTopWidth: 1,
    borderTopColor: "#E0E0E0",
  },
  submitButton: {
    backgroundColor: "#0C46C4",
    borderRadius: 8,
    paddingVertical: 16,
    alignItems: "center",
  },
  submitButtonDisabled: { backgroundColor: "#CCCCCC" },
  submitButtonText: { color: "#FFFFFF", fontSize: 18, fontWeight: "600" },
});