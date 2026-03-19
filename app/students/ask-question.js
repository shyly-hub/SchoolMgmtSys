import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Alert,
  KeyboardAvoidingView,
  Platform,
  Keyboard,
  ActivityIndicator,
} from "react-native";
import React, { useState } from "react";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useTheme } from "../../themes/use-theme";

export default function AskQuestionScreen() {
  const router = useRouter();
  const [questionText, setQuestionText] = useState("");
  const [options, setOptions] = useState(["", "", "", ""]);
  const [correctIndex, setCorrectIndex] = useState(null);
  const [isSaving, setIsSaving] = useState(false);

  // Get theme colors
  const theme = useTheme();
  const isDark = theme.current === "dark";

  const updateOption = (index, value) => {
    const updated = [...options];
    updated[index] = value;
    setOptions(updated);
  };

  const handleSave = async () => {
    if (!questionText.trim()) {
      Alert.alert("Error", "Please enter the question.");
      return;
    }
    if (options.some((o) => !o.trim())) {
      Alert.alert("Error", "Please fill in all 4 options.");
      return;
    }
    if (correctIndex === null) {
      Alert.alert("Error", "Please select the correct answer by tapping the circle.");
      return;
    }

    setIsSaving(true);
    Keyboard.dismiss();

    try {
      const newQ = {
        id: Date.now().toString(),
        text: questionText.trim(),
        options: options.map((o) => o.trim()),
        correctIndex,
        createdAt: new Date().toISOString(),
      };

      const stored = await AsyncStorage.getItem("quizQuestions");
      const all = stored ? JSON.parse(stored) : [];
      all.push(newQ);
      await AsyncStorage.setItem("quizQuestions", JSON.stringify(all));

      Alert.alert("Saved!", "Question added successfully.", [
        { text: "OK", onPress: () => router.back() },
      ]);
    } catch (e) {
      Alert.alert("Error", "Failed to save question.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <StatusBar
        barStyle={isDark ? "light-content" : "dark-content"}
        backgroundColor="#0C46C4"
      />

      <View style={styles.header}>
        <View style={styles.headerTitleContainer}>
          <Ionicons name="help-circle" size={20} color="#FFFFFF" style={{ marginRight: 8 }} />
          <Text style={styles.headerTitle}>ASK QUESTION</Text>
        </View>
      </View>

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          <View style={[styles.contentCard, { backgroundColor: isDark ? "#1E1E1E" : "#FFFFFF" }]}>

            {/* Question */}
            <Text style={[styles.label, { color: theme.color }]}>Question *</Text>
            <TextInput
              style={[
                styles.questionInput,
                {
                  color: theme.color,
                  borderColor: isDark ? "#444" : "#D0D0D0",
                  backgroundColor: isDark ? "#2A2A2A" : "#FFFFFF",
                },
              ]}
              placeholder="Type your question here..."
              placeholderTextColor={isDark ? "#777" : "#999"}
              value={questionText}
              onChangeText={setQuestionText}
              multiline
              textAlignVertical="top"
            />

            {/* Options */}
            <Text style={[styles.label, { color: theme.color }]}>
              Options — tap the ⭕ circle to mark the correct answer *
            </Text>

            {options.map((opt, index) => (
              <View key={index} style={styles.optionRow}>
                <TouchableOpacity
                  style={[
                    styles.correctBtn,
                    correctIndex === index && styles.correctBtnSelected,
                  ]}
                  onPress={() => setCorrectIndex(index)}
                >
                  <Ionicons
                    name={correctIndex === index ? "checkmark-circle" : "ellipse-outline"}
                    size={24}
                    color={correctIndex === index ? "#FFFFFF" : "#0C46C4"}
                  />
                </TouchableOpacity>

                <TextInput
                  style={[
                    styles.optionInput,
                    {
                      color: theme.color,
                      borderColor: isDark ? "#444" : "#D0D0D0",
                      backgroundColor: isDark ? "#2A2A2A" : "#FFFFFF",
                    },
                    correctIndex === index && styles.optionInputCorrect,
                  ]}
                  placeholder={`Option ${index + 1}`}
                  placeholderTextColor={isDark ? "#777" : "#999"}
                  value={opt}
                  onChangeText={(v) => updateOption(index, v)}
                />
              </View>
            ))}

            {correctIndex !== null && (
              <View style={styles.correctHintBox}>
                <Ionicons name="checkmark-circle" size={16} color="#4CAF50" />
                <Text style={styles.correctHint}>
                  Correct answer: Option {correctIndex + 1} — {options[correctIndex] || "..."}
                </Text>
              </View>
            )}

          </View>

          {/* Save Button */}
          <TouchableOpacity
            style={[styles.saveButton, isSaving && styles.saveButtonDisabled]}
            onPress={handleSave}
            disabled={isSaving}
          >
            {isSaving ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={styles.saveButtonText}>Save Question</Text>
            )}
          </TouchableOpacity>

        </ScrollView>
      </KeyboardAvoidingView>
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
  scrollContent: { padding: 16, paddingBottom: 40 },
  contentCard: {
    padding: 20,
    borderRadius: 12,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  label: { fontSize: 14, fontWeight: "500", marginBottom: 10, marginTop: 4 },
  questionInput: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 14,
    minHeight: 100,
    fontSize: 15,
    textAlignVertical: "top",
    marginBottom: 20,
  },
  optionRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
    gap: 10,
  },
  correctBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: "#0C46C4",
    alignItems: "center",
    justifyContent: "center",
  },
  correctBtnSelected: { backgroundColor: "#0C46C4" },
  optionInput: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    fontSize: 14,
  },
  optionInputCorrect: {
    borderColor: "#4CAF50",
    backgroundColor: "#F1FFF3",
  },
  correctHintBox: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#F1FFF3",
    padding: 10,
    borderRadius: 8,
    marginTop: 4,
  },
  correctHint: { fontSize: 13, color: "#2E7D32", fontWeight: "500" },
  saveButton: {
    backgroundColor: "#0C46C4",
    borderRadius: 8,
    paddingVertical: 16,
    alignItems: "center",
  },
  saveButtonDisabled: { backgroundColor: "#90caf9" },
  saveButtonText: { color: "#FFFFFF", fontSize: 16, fontWeight: "600" },
});