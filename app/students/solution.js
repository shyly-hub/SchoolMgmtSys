import {
  StyleSheet, Text, View, SafeAreaView, StatusBar,
  TouchableOpacity, ScrollView, Alert, ActivityIndicator,
} from "react-native";
import React, { useState, useCallback } from "react";
import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Sharing from "expo-sharing";
import * as FileSystem from "expo-file-system";
import { useTheme } from "../../themes/use-theme";

export default function StudentSolutionScreen() {
  const theme = useTheme();
  const isDark = theme.current === "dark";
  const [solutions, setSolutions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [downloadingId, setDownloadingId] = useState(null);

  useFocusEffect(useCallback(() => { loadSolutions(); }, []));

  const loadSolutions = async () => {
    try {
      const stored = await AsyncStorage.getItem("published_solutions");
      setSolutions(stored ? JSON.parse(stored) : []);
    } catch (e) { console.error(e); }
    finally { setLoading(false); }
  };

  const handleDownload = async (item) => {
    if (!item.fileUri) return;
    setDownloadingId(item.id);
    try {
      const isAvailable = await Sharing.isAvailableAsync();
      if (!isAvailable) { Alert.alert("Not supported", "Sharing is not available."); return; }
      let localUri = item.fileUri;
      if (item.fileUri.startsWith("http")) {
        const d = await FileSystem.downloadAsync(item.fileUri, FileSystem.documentDirectory + item.fileName);
        localUri = d.uri;
      }
      await Sharing.shareAsync(localUri, { mimeType: item.mimeType || "application/octet-stream", dialogTitle: "Open Solution", UTI: item.mimeType || "public.data" });
    } catch (e) { Alert.alert("Error", "Failed to open the file."); }
    finally { setDownloadingId(null); }
  };

  const formatDate = (iso) => {
    if (!iso) return "";
    return new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: isDark ? "#121212" : "#F5F5F5" }]}>
      <StatusBar barStyle="light-content" backgroundColor="#0C46C4" />
      <View style={styles.header}>
        <View style={styles.headerTitleContainer}>
          <Ionicons name="bulb" size={20} color="#FFFFFF" style={{ marginRight: 8 }} />
          <Text style={styles.headerTitle}>SOLUTIONS</Text>
        </View>
      </View>
      {loading ? (
        <View style={styles.centered}><ActivityIndicator size="large" color="#0C46C4" /></View>
      ) : solutions.length === 0 ? (
        <View style={styles.centered}>
          <Ionicons name="document-text-outline" size={64} color="#CCC" />
          <Text style={[styles.emptyTitle, { color: isDark ? "#FFF" : "#333" }]}>No Solutions Yet</Text>
          <Text style={[styles.emptyText, { color: isDark ? "#777" : "#999" }]}>Your teacher hasn't published any solutions yet.</Text>
        </View>
      ) : (
        <ScrollView style={styles.scrollContainer}>
          {solutions.map((item) => (
            <View key={item.id} style={[styles.solutionCard, { backgroundColor: isDark ? "#1E1E1E" : "#FFFFFF" }]}>
              <Text style={[styles.questionTitle, { color: isDark ? "#FFF" : "#333" }]}>{item.questionTitle}</Text>
              {item.details ? <Text style={[styles.detailsText, { color: isDark ? "#AAA" : "#555" }]}>{item.details}</Text> : null}
              {item.fileName && (
                <View style={[styles.fileSection, { backgroundColor: isDark ? "#2A2A2A" : "#F0F4FF", borderColor: isDark ? "#444" : "#C5D5FF" }]}>
                  <View style={styles.fileRow}>
                    <Ionicons name="document-attach" size={18} color="#0C46C4" />
                    <Text style={styles.attachedFileName} numberOfLines={1}>{item.fileName}</Text>
                  </View>
                  <TouchableOpacity
                    style={[styles.downloadButton, downloadingId === item.id && styles.downloadButtonDisabled]}
                    onPress={() => handleDownload(item)}
                    disabled={downloadingId === item.id}
                  >
                    {downloadingId === item.id ? (
                      <ActivityIndicator size="small" color="#FFFFFF" />
                    ) : (
                      <>
                        <Ionicons name="download-outline" size={15} color="#FFFFFF" style={{ marginRight: 4 }} />
                        <Text style={styles.downloadButtonText}>Download Answer</Text>
                      </>
                    )}
                  </TouchableOpacity>
                </View>
              )}
              <Text style={[styles.dateText, { color: isDark ? "#777" : "#999" }]}>Published: {formatDate(item.publishedAt)}</Text>
            </View>
          ))}
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { backgroundColor: "#0C46C4", flexDirection: "row", alignItems: "center", justifyContent: "center", paddingHorizontal: 16, paddingVertical: 16 },
  headerTitleContainer: { flexDirection: "row", alignItems: "center" },
  headerTitle: { fontSize: 18, fontWeight: "700", color: "#FFFFFF", letterSpacing: 1 },
  centered: { flex: 1, alignItems: "center", justifyContent: "center", padding: 40 },
  emptyTitle: { fontSize: 18, fontWeight: "700", marginTop: 16 },
  emptyText: { fontSize: 14, textAlign: "center", marginTop: 8 },
  scrollContainer: { flex: 1, padding: 16 },
  solutionCard: { borderRadius: 12, padding: 20, marginBottom: 16, shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 },
  questionTitle: { fontSize: 16, fontWeight: "700", marginBottom: 10 },
  detailsText: { fontSize: 14, lineHeight: 22, marginBottom: 16 },
  fileSection: { borderRadius: 8, borderWidth: 1, padding: 12, marginBottom: 12, gap: 10 },
  fileRow: { flexDirection: "row", alignItems: "center", gap: 6 },
  attachedFileName: { fontSize: 13, color: "#0C46C4", fontWeight: "500", flex: 1 },
  downloadButton: { backgroundColor: "#0C46C4", borderRadius: 6, paddingVertical: 8, paddingHorizontal: 14, flexDirection: "row", alignItems: "center", alignSelf: "flex-start" },
  downloadButtonDisabled: { backgroundColor: "#90caf9" },
  downloadButtonText: { color: "#FFFFFF", fontSize: 13, fontWeight: "600" },
  dateText: { fontSize: 12, marginTop: 4 },
});