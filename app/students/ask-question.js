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
import * as DocumentPicker from "expo-document-picker";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function AskQuestionScreen() {
  const router = useRouter();
  const [question, setQuestion] = useState("");
  const [file, setFile] = useState(null);
  const [isSending, setIsSending] = useState(false);

  const handleUploadFile = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: "*/*",                  // any file type
        copyToCacheDirectory: true,
      });

      if (!result.canceled) {
        const picked = result.assets[0];
        setFile(picked);
        Alert.alert("File Selected", picked.name);
      }
    } catch (error) {
      Alert.alert("Error", "Failed to pick a file.");
      console.error(error);
    }
  };

  const handleAskQuestion = async () => {
    if (!question.trim()) {
      Alert.alert("Error", "Please enter your question.");
      return;
    }

    setIsSending(true);
    Keyboard.dismiss();

    try {
      const newQuestion = {
        id: Date.now().toString(),
        text: question.trim(),
        options: ["Option A", "Option B", "Option C", "Option D"],
        correctIndex: 0,
        fileName: file?.name || null,
        fileUri: file?.uri || null,
        submittedAt: new Date().toISOString(),
      };

      // Load existing questions and add new one
      const stored = await AsyncStorage.getItem("quizQuestions");
      const existing = stored ? JSON.parse(stored) : [];
      existing.push(newQuestion);
      await AsyncStorage.setItem("quizQuestions", JSON.stringify(existing));

      Alert.alert("Success", "Question added successfully!", [
        { text: "OK", onPress: () => router.back() },
      ]);

      setQuestion("");
      setFile(null);
    } catch (error) {
      console.error("Save error:", error);
      Alert.alert("Error", "Failed to save question. Please try again.");
    } finally {
      setIsSending(false);
    }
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

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView
          style={styles.scrollContainer}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.contentCard}>
            <Text style={styles.label}>Ask your Question Below</Text>
            <TextInput
              style={styles.questionInput}
              placeholder="Type your question here..."
              placeholderTextColor="#999"
              value={question}
              onChangeText={setQuestion}
              multiline
              textAlignVertical="top"
              blurOnSubmit={true}
              onSubmitEditing={Keyboard.dismiss}
            />

            {/* Upload File Button — uses DocumentPicker, not ImagePicker */}
            <TouchableOpacity style={styles.uploadButton} onPress={handleUploadFile}>
              <Text style={styles.uploadButtonText}>Upload File</Text>
            </TouchableOpacity>

            {/* Show selected file name + remove option */}
            {file && (
              <View style={styles.fileContainer}>
                <View style={styles.fileInfo}>
                  <Ionicons name="document-attach" size={22} color="#0C46C4" />
                  <Text style={styles.fileName} numberOfLines={1}>
                    {file.name}
                  </Text>
                </View>
                <TouchableOpacity onPress={() => setFile(null)}>
                  <Ionicons name="close-circle" size={22} color="#FF0000" />
                </TouchableOpacity>
              </View>
            )}
          </View>
        </ScrollView>

        {/* Ask Question Button */}
        <View style={styles.bottomContainer}>
          <TouchableOpacity
            style={[styles.askButton, isSending && styles.buttonDisabled]}
            onPress={handleAskQuestion}
            disabled={isSending}
          >
            {isSending ? (
              <ActivityIndicator color="#ffffff" />
            ) : (
              <Text style={styles.askButtonText}>Ask Question</Text>
            )}
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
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
  scrollContainer: { flex: 1 },
  contentCard: {
    backgroundColor: "#FFFFFF",
    padding: 24,
    margin: 16,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  label: { fontSize: 14, color: "#333", marginBottom: 10, fontWeight: "500" },
  questionInput: {
    borderWidth: 1,
    borderColor: "#D0D0D0",
    borderRadius: 8,
    padding: 16,
    minHeight: 250,
    textAlignVertical: "top",
    marginBottom: 20,
    backgroundColor: "#FFFFFF",
    fontSize: 14,
  },
  uploadButton: {
    backgroundColor: "#0C46C4",
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 24,
    alignSelf: "flex-start",
  },
  uploadButtonText: { color: "#FFFFFF", fontSize: 14, fontWeight: "600" },
  fileContainer: {
    marginTop: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#F0F4FF",
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#C5D5FF",
  },
  fileInfo: { flexDirection: "row", alignItems: "center", gap: 8, flex: 1, marginRight: 8 },
  fileName: { fontSize: 13, color: "#0C46C4", fontWeight: "500", flex: 1 },
  bottomContainer: {
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 24,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: "#E0E0E0",
  },
  askButton: {
    backgroundColor: "#0C46C4",
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: "center",
  },
  buttonDisabled: { backgroundColor: "#90caf9" },
  askButtonText: { color: "#FFFFFF", fontSize: 16, fontWeight: "600" },
});