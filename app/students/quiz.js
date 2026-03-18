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
import React, { useState, useEffect, useCallback } from "react";
import { useRouter, useFocusEffect } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";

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

  // Reload questions every time this screen comes into focus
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
    Alert.alert(
      "Remove Questions",
      `Remove ${selectedIds.length} selected question(s)?`,
      [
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
      ]
    );
  };

  const handleAddQuestion = () => {
    router.push("/students/ask-question");
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0C46C4" />

      {/* Header */}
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
            <Text style={styles.emptyText}>No questions yet</Text>
            <Text style={styles.emptySubText}>Tap "Add Question" to create one</Text>
          </View>
        ) : (
          questions.map((question, index) => {
            const isSelected = selectedIds.includes(question.id);
            return (
              <TouchableOpacity
                key={question.id}
                style={[styles.questionCard, isSelected && styles.questionCardSelected]}
                onLongPress={() => toggleSelect(question.id)}
                activeOpacity={0.9}
              >
                {/* Blue header bar */}
                <View style={styles.questionHeader}>
                  <Text style={styles.questionTitle}>Question</Text>
                  {isSelected && (
                    <Ionicons name="checkmark-circle" size={20} color="#FFFFFF" />
                  )}
                </View>

                {/* Question body */}
                <View style={styles.questionBody}>
                  <Text style={styles.questionText}>{question.text}</Text>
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

      {/* Bottom Buttons */}
      <View style={styles.bottomContainer}>
        <TouchableOpacity style={styles.removeButton} onPress={handleRemove}>
          <Text style={styles.removeButtonText}>Remove Question</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.addButton} onPress={handleAddQuestion}>
          <Text style={styles.addButtonText}>Add Question</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F5F5F5" },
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
  emptyText: { fontSize: 18, fontWeight: "600", color: "#666", marginTop: 16 },
  emptySubText: { fontSize: 14, color: "#999", marginTop: 8 },
  questionCard: {
    backgroundColor: "#FFFFFF",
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
  questionText: { fontSize: 14, color: "#555", lineHeight: 22, marginBottom: 12 },
  viewButton: { alignSelf: "flex-end", paddingVertical: 6, paddingHorizontal: 16 },
  viewButtonText: { color: "#0C46C4", fontSize: 14, fontWeight: "700" },
  selectionHint: { textAlign: "center", color: "#0C46C4", fontSize: 13, marginBottom: 16 },
  bottomContainer: {
    flexDirection: "row",
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: "#FFFFFF",
    borderTopWidth: 1,
    borderTopColor: "#E0E0E0",
    gap: 12,
  },
  removeButton: {
    flex: 1,
    backgroundColor: "#F5F5F5",
    borderRadius: 8,
    paddingVertical: 13,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#D0D0D0",
  },
  removeButtonText: { color: "#666", fontSize: 14, fontWeight: "600" },
  addButton: {
    flex: 1,
    backgroundColor: "#0C46C4",
    borderRadius: 8,
    paddingVertical: 13,
    alignItems: "center",
  },
  addButtonText: { color: "#FFFFFF", fontSize: 14, fontWeight: "600" },
});