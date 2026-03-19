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

export default function FirstTermResultScreen() {
  const theme = useTheme();
  const isDark = theme.current === "dark";
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);
  const [downloading, setDownloading] = useState(false);

  useFocusEffect(useCallback(() => { loadResult(); }, []));

  const loadResult = async () => {
    try {
      const stored = await AsyncStorage.getItem("result_terminal1");
      setResult(stored ? JSON.parse(stored) : null);
    } catch (e) { console.error(e); }
    finally { setLoading(false); }
  };

  const handleDownload = async () => {
    if (!result?.fileUri) return;
    setDownloading(true);
    try {
      const isAvailable = await Sharing.isAvailableAsync();
      if (!isAvailable) { Alert.alert("Not supported", "Sharing is not available on this device."); return; }
      let localUri = result.fileUri;
      if (result.fileUri.startsWith("http")) {
        const r = await FileSystem.downloadAsync(result.fileUri, FileSystem.documentDirectory + result.fileName);
        localUri = r.uri;
      }
      await Sharing.shareAsync(localUri, { mimeType: result.mimeType || "application/octet-stream", dialogTitle: "Open Result", UTI: result.mimeType || "public.data" });
    } catch (e) { Alert.alert("Error", "Failed to open the file."); }
    finally { setDownloading(false); }
  };

  const formatDate = (iso) => {
    if (!iso) return "";
    return new Date(iso).toLocaleDateString("en-US", { day: "2-digit", month: "2-digit", year: "2-digit" });
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: isDark ? "#121212" : "#F5F5F5" }]}>
      <StatusBar barStyle="light-content" backgroundColor="#0C46C4" />
      <View style={styles.header}>
        <View style={styles.headerTitleContainer}>
          <Ionicons name="document-text" size={20} color="#FFFFFF" style={{ marginRight: 8 }} />
          <Text style={styles.headerTitle}>RESULT</Text>
        </View>
      </View>
      <View style={styles.termInfoBar}>
        <Text style={styles.termInfoText}>Term: First</Text>
        {result?.publishedAt && <Text style={styles.termInfoText}>Published: {formatDate(result.publishedAt)}</Text>}
      </View>
      <ScrollView style={styles.scrollContainer}>
        {loading ? (
          <View style={styles.centered}><ActivityIndicator size="large" color="#0C46C4" /></View>
        ) : !result ? (
          <View style={[styles.emptyCard, { backgroundColor: isDark ? "#1E1E1E" : "#FFFFFF" }]}>
            <Ionicons name="time-outline" size={52} color="#CCC" />
            <Text style={[styles.emptyTitle, { color: isDark ? "#FFF" : "#333" }]}>Not Published Yet</Text>
            <Text style={[styles.emptyText, { color: isDark ? "#777" : "#999" }]}>Your teacher hasn't published the first term result yet.</Text>
          </View>
        ) : (
          <>
            <View style={[styles.descriptionCard, { backgroundColor: isDark ? "#1E1E1E" : "#FFFFFF" }]}>
              <Text style={[styles.descriptionTitle, { color: isDark ? "#FFF" : "#333" }]}>First Terminal Result</Text>
              <Text style={[styles.descriptionText, { color: isDark ? "#AAA" : "#666" }]}>Your first terminal result has been published. Tap the button below to download.</Text>
            </View>
            <View style={[styles.fileCard, { backgroundColor: isDark ? "#1E1E1E" : "#FFFFFF" }]}>
              <View style={styles.fileRow}>
                <Ionicons name="document-attach" size={40} color="#0C46C4" />
                <View style={styles.fileInfo}>
                  <Text style={[styles.fileName, { color: isDark ? "#FFF" : "#333" }]} numberOfLines={2}>{result.fileName}</Text>
                  <Text style={[styles.fileDate, { color: isDark ? "#777" : "#999" }]}>Published: {formatDate(result.publishedAt)}</Text>
                </View>
              </View>
            </View>
            <TouchableOpacity style={[styles.downloadButton, downloading && styles.downloadButtonDisabled]} onPress={handleDownload} disabled={downloading}>
              {downloading ? <ActivityIndicator color="#FFFFFF" style={{ marginRight: 8 }} /> : <Ionicons name="download-outline" size={20} color="#FFFFFF" style={{ marginRight: 8 }} />}
              <Text style={styles.downloadButtonText}>{downloading ? "Opening..." : "Download your result"}</Text>
            </TouchableOpacity>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { backgroundColor: "#0C46C4", flexDirection: "row", alignItems: "center", justifyContent: "center", paddingHorizontal: 16, paddingVertical: 16 },
  headerTitleContainer: { flexDirection: "row", alignItems: "center" },
  headerTitle: { fontSize: 20, fontWeight: "700", color: "#FFFFFF", letterSpacing: 2 },
  termInfoBar: { backgroundColor: "#0C46C4", flexDirection: "row", justifyContent: "space-between", paddingHorizontal: 20, paddingVertical: 10, borderTopWidth: 1, borderTopColor: "rgba(255,255,255,0.2)" },
  termInfoText: { color: "#FFFFFF", fontSize: 13, fontWeight: "500" },
  scrollContainer: { flex: 1, padding: 16 },
  centered: { flex: 1, alignItems: "center", justifyContent: "center", paddingTop: 80 },
  emptyCard: { borderRadius: 12, padding: 40, alignItems: "center", marginTop: 20, elevation: 3 },
  emptyTitle: { fontSize: 18, fontWeight: "700", marginTop: 16, marginBottom: 8 },
  emptyText: { fontSize: 14, textAlign: "center", lineHeight: 22 },
  descriptionCard: { borderRadius: 12, padding: 20, marginBottom: 16, elevation: 3 },
  descriptionTitle: { fontSize: 16, fontWeight: "700", marginBottom: 10 },
  descriptionText: { fontSize: 13, lineHeight: 20 },
  fileCard: { borderRadius: 12, padding: 20, marginBottom: 16, elevation: 3 },
  fileRow: { flexDirection: "row", alignItems: "center", gap: 14 },
  fileInfo: { flex: 1 },
  fileName: { fontSize: 14, fontWeight: "600", marginBottom: 4 },
  fileDate: { fontSize: 12 },
  downloadButton: { backgroundColor: "#0C46C4", borderRadius: 8, paddingVertical: 14, flexDirection: "row", alignItems: "center", justifyContent: "center", marginBottom: 20 },
  downloadButtonDisabled: { backgroundColor: "#90caf9" },
  downloadButtonText: { color: "#FFFFFF", fontSize: 16, fontWeight: "600" },
});