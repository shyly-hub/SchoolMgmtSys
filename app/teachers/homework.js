import {
  Alert,
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  ScrollView,
  TextInput,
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

export default function TeacherHomeworkUpload() {
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [classGrade, setClassGrade] = useState("");
  const [description, setDescription] = useState("");
  const [file, setFile] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleUploadFile = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: "*/*",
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

  const handleSubmit = async () => {
    if (!title.trim() || !subject.trim() || !classGrade.trim()) {
      Alert.alert("Error", "Please fill in Title, Subject and Class.");
      return;
    }

    setIsSubmitting(true);
    Keyboard.dismiss();

    try {
      const newHomework = {
        id: Date.now().toString(),
        title: title.trim(),
        subject: subject.trim(),
        class: classGrade.trim(),
        description: description.trim(),
        fileName: file?.name || null,
        fileUri: file?.uri || null,
        mimeType: file?.mimeType || null,
        createdAt: new Date().toISOString(),
      };

      const stored = await AsyncStorage.getItem("homeworkList");
      const existing = stored ? JSON.parse(stored) : [];
      existing.unshift(newHomework);
      await AsyncStorage.setItem("homeworkList", JSON.stringify(existing));

      Alert.alert("Success", "Homework uploaded successfully!", [
        { text: "OK", onPress: () => router.back() },
      ]);

      setTitle("");
      setSubject("");
      setClassGrade("");
      setDescription("");
      setFile(null);
    } catch (error) {
      console.error("Submit error:", error);
      Alert.alert("Error", "Failed to upload. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0C46C4" />

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerTitleContainer}>
          <Ionicons name="business" size={20} color="#FFFFFF" style={{ marginRight: 8 }} />
          <Text style={styles.headerTitle}>UPLOAD HOMEWORK</Text>
        </View>
      </View>

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        {/* Everything inside ScrollView including the button */}
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.contentCard}>

            <Text style={styles.label}>Homework Title *</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g., Chapter 5 Exercises"
              placeholderTextColor="#999"
              value={title}
              onChangeText={setTitle}
            />

            <Text style={styles.label}>Subject *</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g., Mathematics"
              placeholderTextColor="#999"
              value={subject}
              onChangeText={setSubject}
            />

            <Text style={styles.label}>Class *</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g., 9-B"
              placeholderTextColor="#999"
              value={classGrade}
              onChangeText={setClassGrade}
            />

            <Text style={styles.label}>Description</Text>
            <TextInput
              style={styles.textArea}
              placeholder="Enter homework details and instructions..."
              placeholderTextColor="#999"
              value={description}
              onChangeText={setDescription}
              multiline
              textAlignVertical="top"
            />

            {/* ── Attach File Section ── */}
            <Text style={styles.label}>Attach File for Students</Text>
            <Text style={styles.hint}>
              Upload a PDF, Word doc, image or any file for students to download.
            </Text>

            <TouchableOpacity style={styles.uploadButton} onPress={handleUploadFile}>
              <Ionicons name="attach" size={18} color="#FFFFFF" style={{ marginRight: 8 }} />
              <Text style={styles.uploadButtonText}>
                {file ? "Change File" : "Upload File"}
              </Text>
            </TouchableOpacity>

            {/* Selected file preview */}
            {file ? (
              <View style={styles.fileContainer}>
                <View style={styles.fileInfo}>
                  <Ionicons name="document-attach" size={20} color="#0C46C4" />
                  <Text style={styles.fileName} numberOfLines={2}>{file.name}</Text>
                </View>
                <TouchableOpacity onPress={() => setFile(null)}>
                  <Ionicons name="close-circle" size={22} color="#FF3B30" />
                </TouchableOpacity>
              </View>
            ) : (
              <View style={styles.noFileBox}>
                <Ionicons name="document-outline" size={28} color="#CCC" />
                <Text style={styles.noFileText}>No file attached yet</Text>
              </View>
            )}

          </View>

          {/* Upload Homework Button — inside scroll so always reachable */}
          <TouchableOpacity
            style={[styles.submitButton, isSubmitting && styles.submitButtonDisabled]}
            onPress={handleSubmit}
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={styles.submitButtonText}>Upload Homework</Text>
            )}
          </TouchableOpacity>

        </ScrollView>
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
  scrollContent: {
    padding: 16,
    paddingBottom: 40,
  },
  contentCard: {
    backgroundColor: "#FFFFFF",
    padding: 24,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    color: "#333",
    marginBottom: 8,
    marginTop: 16,
    fontWeight: "500",
  },
  hint: {
    fontSize: 12,
    color: "#999",
    marginBottom: 10,
    marginTop: -4,
  },
  input: {
    borderWidth: 1,
    borderColor: "#D0D0D0",
    borderRadius: 8,
    padding: 12,
    fontSize: 14,
    backgroundColor: "#FFFFFF",
  },
  textArea: {
    borderWidth: 1,
    borderColor: "#D0D0D0",
    borderRadius: 8,
    padding: 16,
    minHeight: 120,
    textAlignVertical: "top",
    fontSize: 14,
    backgroundColor: "#FFFFFF",
  },
  uploadButton: {
    backgroundColor: "#0C46C4",
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 20,
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  uploadButtonText: { color: "#FFFFFF", fontSize: 14, fontWeight: "600" },
  fileContainer: {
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
  noFileBox: {
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#F8F8F8",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#E0E0E0",
    borderStyle: "dashed",
    padding: 20,
    gap: 6,
  },
  noFileText: { fontSize: 13, color: "#CCC" },
  submitButton: {
    backgroundColor: "#0C46C4",
    borderRadius: 8,
    paddingVertical: 16,
    alignItems: "center",
  },
  submitButtonDisabled: { backgroundColor: "#90caf9" },
  submitButtonText: { color: "#FFFFFF", fontSize: 16, fontWeight: "600" },
});