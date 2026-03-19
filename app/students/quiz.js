import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  ScrollView,
  Alert,
} from "react-native";
import React, { useState, useCallback } from "react";
import { useRouter, useFocusEffect } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useTheme } from "../../themes/use-theme";

const DEFAULT_QUESTIONS = [
  {
    id: "1",
    text: "What is the capital of Nepal?",
    options: ["Kathmandu", "Pokhara", "Biratnagar", "Lalitpur"],
    correctIndex: 0,
  },
  {
    id: "2",
    text: "Who wrote the book 'Muna Madan'?",
    options: ["Laxmi Prasad Devkota", "Bhanubhakta", "Parijat", "BP Koirala"],
    correctIndex: 0,
  },
  {
    id: "3",
    text: "What is 15 × 12?",
    options: ["170", "180", "175", "185"],
    correctIndex: 1,
  },
];

export default function QuizScreen() {
  const router = useRouter();
  const [questions, setQuestions] = useState([]);
  const [selectedIds, setSelectedIds] = useState([]);
  const theme = useTheme();
  const isDark = theme.current === "dark";

  useFocusEffect(
    useCallback(() => {
      loadQuestions();
    }, [])
  );

  const loadQuestions = async () => {
    try {
      const stored = await AsyncStorage.getItem("quizQuestions");
      if (stored) {
        setQuestions(JSON.parse(stored));
      } else {
        await AsyncStorage.setItem("quizQuestions", JSON.stringify(DEFAULT_QUESTIONS));
        setQuestions(DEFAULT_QUESTIONS);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const toggleSelect = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleRemove = () => {
    if (selectedIds.length === 0) {
      Alert.alert("No question selected", "Long-press a question to select it first.");
      return;
    }
    Alert.alert("Remove Questions", `Remove ${selectedIds.length} question(s)?`, [
      { text: "Cancel", style: "cancel" },
      {
        text: "Remove",
        style: "destructive",
        onPress: async () => {
          const updated = questions.filter((q) => !selectedIds.includes(q.id));
          await AsyncStorage.setItem("quizQuestions", JSON.stringify(updated));
          setQuestions(updated);
          setSelectedIds([]);
        },
      },
    ]);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: isDark ? "#121212" : "#F5F5F5" }]}>
      <StatusBar barStyle="light-content" backgroundColor="#0C46C4" />

      <View style={styles.header}>
        <View style={styles.headerTitleContainer}>
          <Ionicons name="document-text" size={20} color="#FFFFFF" style={{ marginRight: 8 }} />
          <Text style={styles.headerTitle}>QUIZ</Text>
        </View>
      </View>

      <ScrollView style={styles.scrollContainer}>
        {questions.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Ionicons name="help-circle-outline" size={64} color="#CCC" />
            <Text style={[styles.emptyText, { color: isDark ? "#AAA" : "#666" }]}>No questions yet</Text>
            <Text style={[styles.emptySubText, { color: isDark ? "#777" : "#999" }]}>Tap "Add Question" to create one</Text>
          </View>
        ) : (
          questions.map((question) => {
            const isSelected = selectedIds.includes(question.id);
            return (
              <TouchableOpacity
                key={question.id}
                style={[
                  styles.questionCard,
                  isSelected && styles.questionCardSelected,
                  { backgroundColor: isDark ? "#1E1E1E" : "#FFFFFF" },
                ]}
                onLongPress={() => toggleSelect(question.id)}
                activeOpacity={0.9}
              >
                <View style={styles.questionHeader}>
                  <Text style={styles.questionTitle}>Question</Text>
                  {isSelected && (
                    <Ionicons name="checkmark-circle" size={20} color="#FFFFFF" />
                  )}
                </View>
                <View style={styles.questionBody}>
                  <Text style={[styles.questionText, { color: isDark ? "#CCC" : "#555" }]}>
                    {question.text}
                  </Text>
                  <TouchableOpacity
                    style={styles.viewButton}
                    onPress={() =>
                      router.push({
                        pathname: "/students/quiz-question",
                        params: { questionId: question.id },
                      })
                    }
                  >
                    <Text style={styles.viewButtonText}>VIEW</Text>
                  </TouchableOpacity>
                </View>
              </TouchableOpacity>
            );
          })
        )}
        {selectedIds.length > 0 && (
          <Text style={styles.selectionHint}>
            {selectedIds.length} selected — tap "Remove Question" to delete
          </Text>
        )}
      </ScrollView>

      {/* Start Quiz Button */}
      <TouchableOpacity
        style={styles.startQuizButton}
        onPress={() => router.push("/students/quiz-start")}
      >
        <Ionicons name="play-circle" size={20} color="#FFFFFF" style={{ marginRight: 8 }} />
        <Text style={styles.startQuizButtonText}>Start Quiz</Text>
      </TouchableOpacity>

      <View style={[styles.bottomContainer, { backgroundColor: isDark ? "#1E1E1E" : "#FFFFFF", borderTopColor: isDark ? "#333" : "#E0E0E0" }]}>
        <TouchableOpacity style={[styles.removeButton, { backgroundColor: isDark ? "#2A2A2A" : "#F5F5F5", borderColor: isDark ? "#444" : "#D0D0D0" }]} onPress={handleRemove}>
          <Text style={[styles.removeButtonText, { color: isDark ? "#AAA" : "#666" }]}>Remove Question</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => router.push("/students/ask-question")}
        >
          <Text style={styles.addButtonText}>Add Question</Text>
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
  scrollContainer: { flex: 1, padding: 16 },
  emptyContainer: { alignItems: "center", justifyContent: "center", paddingTop: 80 },
  emptyText: { fontSize: 18, fontWeight: "600", marginTop: 16 },
  emptySubText: { fontSize: 14, marginTop: 8 },
  questionCard: {
    borderRadius: 12,
    marginBottom: 16,
    overflow: "hidden",
    borderWidth: 2,
    borderColor: "transparent",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  questionCardSelected: { borderColor: "#0C46C4" },
  questionHeader: {
    backgroundColor: "#0C46C4",
    padding: 14,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  questionTitle: { color: "#FFFFFF", fontSize: 15, fontWeight: "700" },
  questionBody: { padding: 16 },
  questionText: { fontSize: 14, lineHeight: 22, marginBottom: 12 },
  viewButton: { alignSelf: "flex-end", paddingVertical: 6, paddingHorizontal: 16 },
  viewButtonText: { color: "#0C46C4", fontSize: 14, fontWeight: "700" },
  selectionHint: { textAlign: "center", color: "#0C46C4", fontSize: 13, marginBottom: 16 },
  startQuizButton: {
    flexDirection: "row",
    backgroundColor: "#28C2A0",
    marginHorizontal: 16,
    marginBottom: 8,
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  startQuizButtonText: { color: "#FFFFFF", fontSize: 16, fontWeight: "600" },
  bottomContainer: {
    flexDirection: "row",
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderTopWidth: 1,
    gap: 12,
  },
  removeButton: {
    flex: 1,
    borderRadius: 8,
    paddingVertical: 13,
    alignItems: "center",
    borderWidth: 1,
  },
  removeButtonText: { fontSize: 14, fontWeight: "600" },
  addButton: {
    flex: 1,
    backgroundColor: "#0C46C4",
    borderRadius: 8,
    paddingVertical: 13,
    alignItems: "center",
  },
  addButtonText: { color: "#FFFFFF", fontSize: 14, fontWeight: "600" },
});