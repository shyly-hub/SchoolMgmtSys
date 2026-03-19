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
  TextInput,
} from "react-native";
import React, { useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import * as DocumentPicker from "expo-document-picker";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function TeacherExamRoutineScreen() {
  const router = useRouter();
  const [description, setDescription] = useState("");
  const [file, setFile] = useState(null);
  const [isPublishing, setIsPublishing] = useState(false);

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
    } catch (e) {
      Alert.alert("Error", "Failed to pick a file.");
    }
  };

  const handlePublish = async () => {
    if (!file) {
      Alert.alert("No file", "Please upload an exam routine file first.");
      return;
    }

    setIsPublishing(true);
    try {
      const routine = {
        description: description.trim(),
        fileName: file.name,
        fileUri: file.uri,
        mimeType: file.mimeType || "application/octet-stream",
        publishedAt: new Date().toISOString(),
      };

      await AsyncStorage.setItem("exam_routine", JSON.stringify(routine));

      Alert.alert("Published!", "Exam routine is now visible to students.", [
        { text: "OK", onPress: () => router.back() },
      ]);

      setDescription("");
      setFile(null);
    } catch (e) {
      Alert.alert("Error", "Failed to publish. Please try again.");
    } finally {
      setIsPublishing(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0C46C4" />

      <View style={styles.header}>
        <View style={styles.headerTitleContainer}>
          <Ionicons name="calendar" size={20} color="#FFFFFF" style={{ marginRight: 8 }} />
          <Text style={styles.headerTitle}>EXAM ROUTINE</Text>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.contentCard}>
          <Text style={styles.label}>Description (optional)</Text>
          <TextInput
            style={styles.textArea}
            placeholder="Add a note for students about the exam schedule..."
            placeholderTextColor="#999"
            value={description}
            onChangeText={setDescription}
            multiline
            textAlignVertical="top"
          />

          <Text style={styles.label}>Upload Exam Routine File</Text>
          <Text style={styles.hint}>Upload a PDF, image, or document of the exam schedule.</Text>

          <TouchableOpacity style={styles.uploadButton} onPress={handleUploadFile}>
            <Ionicons name="attach" size={18} color="#FFFFFF" style={{ marginRight: 8 }} />
            <Text style={styles.uploadButtonText}>
              {file ? "Change File" : "Upload File"}
            </Text>
          </TouchableOpacity>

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
              <Ionicons name="calendar-outline" size={36} color="#CCC" />
              <Text style={styles.noFileText}>No file uploaded yet</Text>
            </View>
          )}
        </View>

        <TouchableOpacity
          style={[styles.publishButton, isPublishing && styles.publishButtonDisabled]}
          onPress={handlePublish}
          disabled={isPublishing}
        >
          {isPublishing ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text style={styles.publishButtonText}>Publish Exam Routine</Text>
          )}
        </TouchableOpacity>
      </ScrollView>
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
  scrollContent: { padding: 16, paddingBottom: 40 },
  contentCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 24,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  label: { fontSize: 14, color: "#333", fontWeight: "500", marginBottom: 8, marginTop: 16 },
  hint: { fontSize: 12, color: "#999", marginBottom: 10, marginTop: -4 },
  textArea: {
    borderWidth: 1,
    borderColor: "#D0D0D0",
    borderRadius: 8,
    padding: 12,
    minHeight: 100,
    fontSize: 14,
    textAlignVertical: "top",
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
    backgroundColor: "#F8F8F8",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#E0E0E0",
    borderStyle: "dashed",
    padding: 24,
    gap: 8,
  },
  noFileText: { fontSize: 13, color: "#CCC" },
  publishButton: {
    backgroundColor: "#0C46C4",
    borderRadius: 8,
    paddingVertical: 16,
    alignItems: "center",
  },
  publishButtonDisabled: { backgroundColor: "#90caf9" },
  publishButtonText: { color: "#FFFFFF", fontSize: 16, fontWeight: "600" },
});