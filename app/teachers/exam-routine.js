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
import React, { useState, useCallback } from "react";
import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect, useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as DocumentPicker from "expo-document-picker";

export default function TeacherExamRoutineScreen() {
  const router = useRouter();
  const [routine, setRoutine] = useState(null);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);

  useFocusEffect(useCallback(() => { loadRoutine(); }, []));

  const loadRoutine = async () => {
    try {
      const stored = await AsyncStorage.getItem("exam_routine");
      setRoutine(stored ? JSON.parse(stored) : null);
    } catch (e) { console.error(e); }
    finally { setLoading(false); }
  };

  const handleUpload = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: "*/*",
        copyToCacheDirectory: true,
      });
      if (result.canceled) return;

      setUploading(true);
      const file = result.assets[0];

      // ✅ Use the URI directly — no FileSystem.copyAsync needed
      const routineData = {
        fileName: file.name,
        fileUri: file.uri,   // use picker URI directly
        mimeType: file.mimeType || "application/octet-stream",
        publishedAt: new Date().toISOString(),
      };

      // ✅ Always overwrite — removes old file and saves new one
      await AsyncStorage.setItem("exam_routine", JSON.stringify(routineData));
      setRoutine(routineData);
      Alert.alert("Published!", "Exam routine has been published for students.");
    } catch (e) {
      console.error("Upload error:", e);
      Alert.alert("Error", "Failed to pick file. Please try again.");
    } finally {
      setUploading(false);
    }
  };

  const handleRemove = () => {
    Alert.alert("Remove Routine", "Remove the published exam routine?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Remove", style: "destructive",
        onPress: async () => {
          await AsyncStorage.removeItem("exam_routine");
          setRoutine(null);
        },
      },
    ]);
  };

  const getCurrentDate = () => {
    const today = new Date();
    const day   = String(today.getDate()).padStart(2, "0");
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const year  = String(today.getFullYear()).slice(-2);
    return `${day}/${month}/${year}`;
  };

  const formatDate = (iso) => {
    if (!iso) return "";
    return new Date(iso).toLocaleDateString("en-US", {
      month: "short", day: "numeric", year: "numeric",
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1f45bd" />

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <Ionicons name="calendar" size={26} color="#FFFFFF" style={{ marginRight: 8 }} />
          <Text style={styles.headerTitle}>EXAM ROUTINE</Text>
        </View>
      </View>

      {/* Info Bar */}
      <View style={styles.infoBar}>
        <Text style={styles.infoText}>Class: SD A5</Text>
        <Text style={styles.infoText}>Date: {getCurrentDate()}</Text>
      </View>

      {loading ? (
        <View style={styles.centered}>
          <ActivityIndicator size="large" color="#1f45bd" />
        </View>
      ) : (
        <ScrollView style={styles.scrollContainer}>

          {/* Add Marks Card */}
          <TouchableOpacity
            style={styles.addMarksCard}
            onPress={() => router.push("/teachers/add-marks")}
          >
            <View style={styles.addMarksLeft}>
              <View style={styles.addMarksIconBox}>
                <Ionicons name="create" size={24} color="#FFFFFF" />
              </View>
              <View>
                <Text style={styles.addMarksTitle}>Add Marks</Text>
                <Text style={styles.addMarksSubtitle}>Enter student exam scores</Text>
              </View>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#FFFFFF" />
          </TouchableOpacity>

          {/* Section label */}
          <Text style={styles.sectionLabel}>Published Exam Routine</Text>

          {!routine ? (
            <View style={styles.emptyCard}>
              <Ionicons name="calendar-outline" size={52} color="#CCC" />
              <Text style={styles.emptyTitle}>Not Published Yet</Text>
              <Text style={styles.emptyText}>
                Upload an exam routine file to share with students.
              </Text>
            </View>
          ) : (
            <View style={styles.fileCard}>
              <View style={styles.fileRow}>
                <Ionicons name="document-attach" size={36} color="#5373cc" />
                <View style={styles.fileInfo}>
                  <Text style={styles.fileName} numberOfLines={2}>
                    {routine.fileName}
                  </Text>
                  <Text style={styles.fileDate}>
                    Published: {formatDate(routine.publishedAt)}
                  </Text>
                </View>
              </View>
              <TouchableOpacity style={styles.removeButton} onPress={handleRemove}>
                <Ionicons name="trash-outline" size={16} color="#F44336" style={{ marginRight: 6 }} />
                <Text style={styles.removeButtonText}>Remove</Text>
              </TouchableOpacity>
            </View>
          )}

          {/* Upload / Replace Button */}
          <TouchableOpacity
            style={[styles.uploadButton, uploading && styles.uploadButtonDisabled]}
            onPress={handleUpload}
            disabled={uploading}
          >
            {uploading ? (
              <ActivityIndicator color="#FFFFFF" style={{ marginRight: 8 }} />
            ) : (
              <Ionicons
                name="cloud-upload-outline"
                size={20}
                color="#FFFFFF"
                style={{ marginRight: 8 }}
              />
            )}
            <Text style={styles.uploadButtonText}>
              {uploading
                ? "Uploading..."
                : routine
                ? "Replace Routine"
                : "Upload Exam Routine"}
            </Text>
          </TouchableOpacity>

        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F5F5F5" },
  header: {
    backgroundColor: "#1f45bd",
    padding: 15,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  headerContent: { flexDirection: "row", alignItems: "center" },
  headerTitle: { color: "#FFFFFF", fontSize: 18, fontWeight: "bold", letterSpacing: 2 },
  infoBar: {
    backgroundColor: "#5373cc",
    padding: 12,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  infoText: { color: "#FFFFFF", fontSize: 14 },
  centered: { flex: 1, alignItems: "center", justifyContent: "center", padding: 40 },
  scrollContainer: { flex: 1, padding: 16 },
  addMarksCard: {
    backgroundColor: "#1f45bd",
    borderRadius: 12,
    padding: 18,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 20,
    elevation: 4,
    shadowColor: "#1f45bd",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  addMarksLeft: { flexDirection: "row", alignItems: "center", gap: 14 },
  addMarksIconBox: {
    width: 44, height: 44, borderRadius: 10,
    backgroundColor: "rgba(255,255,255,0.2)",
    alignItems: "center", justifyContent: "center",
  },
  addMarksTitle: { fontSize: 16, fontWeight: "700", color: "#FFFFFF" },
  addMarksSubtitle: { fontSize: 12, color: "rgba(255,255,255,0.75)", marginTop: 2 },
  sectionLabel: {
    fontSize: 13, fontWeight: "700", color: "#5373cc",
    letterSpacing: 1, marginBottom: 10, textTransform: "uppercase",
  },
  emptyCard: {
    backgroundColor: "#FFFFFF", borderRadius: 12,
    padding: 40, alignItems: "center", marginBottom: 16, elevation: 2,
  },
  emptyTitle: { fontSize: 16, fontWeight: "700", color: "#333", marginTop: 12, marginBottom: 6 },
  emptyText: { fontSize: 13, color: "#999", textAlign: "center", lineHeight: 20 },
  fileCard: {
    backgroundColor: "#FFFFFF", borderRadius: 12, padding: 20,
    marginBottom: 16, borderLeftWidth: 4, borderLeftColor: "#5373cc", elevation: 3,
  },
  fileRow: { flexDirection: "row", alignItems: "center", gap: 14, marginBottom: 16 },
  fileInfo: { flex: 1 },
  fileName: { fontSize: 14, fontWeight: "600", color: "#5373cc", marginBottom: 4 },
  fileDate: { fontSize: 12, color: "#999" },
  removeButton: {
    flexDirection: "row", alignItems: "center", alignSelf: "flex-end",
    paddingVertical: 6, paddingHorizontal: 12,
    borderRadius: 6, borderWidth: 1, borderColor: "#F44336",
  },
  removeButtonText: { fontSize: 13, color: "#F44336", fontWeight: "600" },
  uploadButton: {
    backgroundColor: "#5373cc", borderRadius: 8, paddingVertical: 14,
    flexDirection: "row", alignItems: "center",
    justifyContent: "center", marginBottom: 20,
  },
  uploadButtonDisabled: { backgroundColor: "#90caf9" },
  uploadButtonText: { color: "#FFFFFF", fontSize: 16, fontWeight: "600" },
});