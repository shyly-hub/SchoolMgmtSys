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
import { useFocusEffect } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Sharing from "expo-sharing";
import * as FileSystem from "expo-file-system";
import { useTheme } from "../../themes/use-theme";

export default function StudentExamRoutineScreen() {
  const [routine, setRoutine] = useState(null);
  const [loading, setLoading] = useState(true);
  const [downloading, setDownloading] = useState(false);

  const theme = useTheme();
  const isDark = theme.current === "dark";

  useFocusEffect(
    useCallback(() => {
      loadRoutine();
    }, [])
  );

  const loadRoutine = async () => {
    try {
      const stored = await AsyncStorage.getItem("exam_routine");
      setRoutine(stored ? JSON.parse(stored) : null);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = async () => {
    if (!routine?.fileUri) return;
    setDownloading(true);
    try {
      const isAvailable = await Sharing.isAvailableAsync();
      if (!isAvailable) {
        Alert.alert("Not supported", "Sharing is not available on this device.");
        return;
      }
      let localUri = routine.fileUri;
      if (routine.fileUri.startsWith("http")) {
        const downloaded = await FileSystem.downloadAsync(
          routine.fileUri,
          FileSystem.documentDirectory + routine.fileName
        );
        localUri = downloaded.uri;
      }
      await Sharing.shareAsync(localUri, {
        mimeType: routine.mimeType || "application/octet-stream",
        dialogTitle: "Open Exam Routine",
        UTI: routine.mimeType || "public.data",
      });
    } catch (e) {
      Alert.alert("Error", "Failed to open the file.");
    } finally {
      setDownloading(false);
    }
  };

  const formatDate = (iso) => {
    if (!iso) return "";
    return new Date(iso).toLocaleDateString("en-US", {
      month: "short", day: "numeric", year: "numeric",
    });
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: isDark ? "#121212" : "#F5F5F5" }]}>
      <StatusBar barStyle="light-content" backgroundColor="#0C46C4" />

      <View style={styles.header}>
        <View style={styles.headerTitleContainer}>
          <Ionicons name="calendar" size={20} color="#FFFFFF" style={{ marginRight: 8 }} />
          <Text style={styles.headerTitle}>EXAM ROUTINE</Text>
        </View>
      </View>

      {loading ? (
        <View style={styles.centered}>
          <ActivityIndicator size="large" color="#0C46C4" />
        </View>
      ) : !routine ? (
        <View style={styles.centered}>
          <Ionicons name="calendar-outline" size={64} color="#CCC" />
          <Text style={[styles.emptyTitle, { color: isDark ? "#FFFFFF" : "#333" }]}>Not Published Yet</Text>
          <Text style={[styles.emptyText, { color: isDark ? "#777" : "#999" }]}>
            Your teacher hasn't published the exam routine yet. Check back later.
          </Text>
        </View>
      ) : (
        <ScrollView style={styles.scrollContainer}>
          <View style={[styles.contentCard, { backgroundColor: isDark ? "#1E1E1E" : "#FFFFFF" }]}>
            <Text style={[styles.title, { color: isDark ? "#FFFFFF" : "#333" }]}>Exam Schedule</Text>

            {routine.description ? (
              <Text style={[styles.description, { color: isDark ? "#AAA" : "#666" }]}>{routine.description}</Text>
            ) : null}

            <View style={[styles.fileSection, { backgroundColor: isDark ? "#2A2A2A" : "#F0F4FF", borderColor: isDark ? "#444" : "#C5D5FF" }]}>
              <View style={styles.fileRow}>
                <Ionicons name="document-attach" size={24} color="#0C46C4" />
                <View style={styles.fileInfo}>
                  <Text style={[styles.fileName, { color: isDark ? "#FFFFFF" : "#333" }]} numberOfLines={2}>
                    {routine.fileName}
                  </Text>
                  <Text style={[styles.fileDate, { color: isDark ? "#777" : "#999" }]}>
                    Published: {formatDate(routine.publishedAt)}
                  </Text>
                </View>
              </View>
            </View>

            <TouchableOpacity
              style={[styles.downloadButton, downloading && styles.downloadButtonDisabled]}
              onPress={handleDownload}
              disabled={downloading}
            >
              {downloading ? (
                <ActivityIndicator color="#FFFFFF" style={{ marginRight: 8 }} />
              ) : (
                <Ionicons name="download-outline" size={20} color="#FFFFFF" style={{ marginRight: 8 }} />
              )}
              <Text style={styles.downloadButtonText}>
                {downloading ? "Opening..." : "Download Exam Routine"}
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      )}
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
  centered: { flex: 1, alignItems: "center", justifyContent: "center", padding: 40 },
  emptyTitle: { fontSize: 18, fontWeight: "700", marginTop: 16 },
  emptyText: { fontSize: 14, textAlign: "center", marginTop: 8, lineHeight: 22 },
  scrollContainer: { flex: 1, padding: 16 },
  contentCard: {
    borderRadius: 12,
    padding: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  title: { fontSize: 18, fontWeight: "700", marginBottom: 12 },
  description: { fontSize: 14, lineHeight: 22, marginBottom: 20 },
  fileSection: {
    borderRadius: 8,
    borderWidth: 1,
    padding: 16,
    marginBottom: 20,
  },
  fileRow: { flexDirection: "row", alignItems: "center", gap: 12 },
  fileInfo: { flex: 1 },
  fileName: { fontSize: 14, fontWeight: "600", marginBottom: 4 },
  fileDate: { fontSize: 12 },
  downloadButton: {
    backgroundColor: "#0C46C4",
    borderRadius: 8,
    paddingVertical: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  downloadButtonDisabled: { backgroundColor: "#90caf9" },
  downloadButtonText: { color: "#FFFFFF", fontSize: 16, fontWeight: "600" },
});