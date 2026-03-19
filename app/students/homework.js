import {
  StyleSheet, Text, View, SafeAreaView, StatusBar,
  FlatList, TouchableOpacity, Alert, ActivityIndicator,
} from "react-native";
import React, { useState, useCallback } from "react";
import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Sharing from "expo-sharing";
import * as FileSystem from "expo-file-system";
import { useTheme } from "../../themes/use-theme";

export default function StudentHomeworkScreen() {
  const theme = useTheme();
  const isDark = theme.current === "dark";
  const [homeworkList, setHomeworkList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [downloadingId, setDownloadingId] = useState(null);

  useFocusEffect(useCallback(() => { loadHomework(); }, []));

  const loadHomework = async () => {
    try {
      const stored = await AsyncStorage.getItem("homeworkList");
      setHomeworkList(stored ? JSON.parse(stored) : []);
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
      await Sharing.shareAsync(localUri, { mimeType: item.mimeType || "application/octet-stream", dialogTitle: "Open Homework File", UTI: item.mimeType || "public.data" });
    } catch (e) { Alert.alert("Error", "Failed to open the file."); }
    finally { setDownloadingId(null); }
  };

  if (loading) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: isDark ? "#121212" : "#F5F5F5" }]}>
        <StatusBar barStyle="light-content" backgroundColor="#0C46C4" />
        <View style={styles.header}>
          <View style={styles.headerTitleContainer}>
            <Ionicons name="business" size={20} color="#FFFFFF" style={{ marginRight: 8 }} />
            <Text style={styles.headerTitle}>HOMEWORK</Text>
          </View>
        </View>
        <View style={styles.centered}><ActivityIndicator size="large" color="#0C46C4" /></View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: isDark ? "#121212" : "#F5F5F5" }]}>
      <StatusBar barStyle="light-content" backgroundColor="#0C46C4" />
      <View style={styles.header}>
        <View style={styles.headerTitleContainer}>
          <Ionicons name="business" size={20} color="#FFFFFF" style={{ marginRight: 8 }} />
          <Text style={styles.headerTitle}>HOMEWORK</Text>
        </View>
      </View>
      {homeworkList.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Ionicons name="document-text-outline" size={64} color="#CCC" />
          <Text style={[styles.emptyText, { color: isDark ? "#AAA" : "#666" }]}>No homework assigned yet</Text>
          <Text style={[styles.emptySubText, { color: isDark ? "#777" : "#999" }]}>Check back later for assignments</Text>
        </View>
      ) : (
        <FlatList
          data={homeworkList}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContainer}
          renderItem={({ item }) => (
            <View style={[styles.homeworkCard, { backgroundColor: isDark ? "#1E1E1E" : "#FFFFFF" }]}>
              <View style={styles.homeworkHeader}>
                <Text style={styles.subjectText}>{item.subject}</Text>
                <Text style={[styles.classText, { backgroundColor: isDark ? "#2A2A2A" : "#F0F0F0", color: isDark ? "#AAA" : "#666" }]}>{item.class}</Text>
              </View>
              <Text style={[styles.homeworkTitle, { color: isDark ? "#FFF" : "#333" }]}>{item.title}</Text>
              {item.description ? <Text style={[styles.description, { color: isDark ? "#AAA" : "#666" }]}>{item.description}</Text> : null}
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
                        <Text style={styles.downloadButtonText}>Download</Text>
                      </>
                    )}
                  </TouchableOpacity>
                </View>
              )}
              <View style={styles.dateContainer}>
                <Ionicons name="time-outline" size={14} color="#999" />
                <Text style={[styles.dateText, { color: isDark ? "#777" : "#999" }]}>
                  {new Date(item.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                </Text>
              </View>
            </View>
          )}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { backgroundColor: "#0C46C4", flexDirection: "row", alignItems: "center", justifyContent: "center", paddingHorizontal: 16, paddingVertical: 16 },
  headerTitleContainer: { flexDirection: "row", alignItems: "center" },
  headerTitle: { fontSize: 18, fontWeight: "700", color: "#FFFFFF", letterSpacing: 1 },
  centered: { flex: 1, alignItems: "center", justifyContent: "center" },
  emptyContainer: { flex: 1, justifyContent: "center", alignItems: "center", paddingHorizontal: 40 },
  emptyText: { marginTop: 16, fontSize: 18, fontWeight: "600" },
  emptySubText: { marginTop: 8, fontSize: 14 },
  listContainer: { padding: 16 },
  homeworkCard: { borderRadius: 12, padding: 20, marginBottom: 16, shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 },
  homeworkHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 10 },
  subjectText: { fontSize: 14, fontWeight: "700", color: "#0C46C4" },
  classText: { fontSize: 12, paddingHorizontal: 8, paddingVertical: 4, borderRadius: 4 },
  homeworkTitle: { fontSize: 16, fontWeight: "600", marginBottom: 10 },
  description: { fontSize: 14, lineHeight: 20, marginBottom: 12 },
  fileSection: { borderRadius: 8, borderWidth: 1, padding: 12, marginBottom: 12, gap: 10 },
  fileRow: { flexDirection: "row", alignItems: "center", gap: 6 },
  attachedFileName: { fontSize: 13, color: "#0C46C4", fontWeight: "500", flex: 1 },
  downloadButton: { backgroundColor: "#0C46C4", borderRadius: 6, paddingVertical: 8, paddingHorizontal: 14, flexDirection: "row", alignItems: "center", alignSelf: "flex-start" },
  downloadButtonDisabled: { backgroundColor: "#90caf9" },
  downloadButtonText: { color: "#FFFFFF", fontSize: 13, fontWeight: "600" },
  dateContainer: { flexDirection: "row", alignItems: "center", gap: 5, marginTop: 4 },
  dateText: { fontSize: 12 },
});