import { StyleSheet, Text, View, SafeAreaView, StatusBar, ScrollView } from "react-native";
import React from "react";
import { Ionicons } from "@expo/vector-icons";
import { Stack } from "expo-router";
import { useTheme } from "../../themes/use-theme";

export default function PublicationProfileScreen() {
  const theme = useTheme();
  const isDark = theme.current === "dark";

  const publications = [
    { id: "1", title: "Annual Academic Report 2024", date: "Jan 2024", type: "Report", icon: "document-text" },
    { id: "2", title: "School Newsletter - Spring Edition", date: "Mar 2024", type: "Newsletter", icon: "newspaper" },
    { id: "3", title: "Student Achievement Magazine", date: "Jun 2024", type: "Magazine", icon: "book" },
    { id: "4", title: "Science Fair Results 2024", date: "Sep 2024", type: "Report", icon: "flask" },
    { id: "5", title: "Sports Day Highlights", date: "Oct 2024", type: "Newsletter", icon: "trophy" },
  ];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: isDark ? "#121212" : "#F5F5F5" }]}>
      <StatusBar barStyle="light-content" backgroundColor="#0C46C4" />
      <Stack.Screen options={{ headerShown: false }} />
      <View style={styles.header}>
        <View style={styles.headerTitleContainer}>
          <Ionicons name="book" size={20} color="#FFFFFF" style={{ marginRight: 8 }} />
          <Text style={styles.headerTitle}>PROFILE OF PUBLICATION</Text>
        </View>
      </View>
      <ScrollView style={styles.scrollContainer}>
        <View style={[styles.bannerCard, { backgroundColor: isDark ? "#1E1E1E" : "#FFFFFF" }]}>
          <Ionicons name="library" size={48} color="#0C46C4" />
          <Text style={[styles.bannerTitle, { color: isDark ? "#FFF" : "#333" }]}>School Publications</Text>
          <Text style={[styles.bannerText, { color: isDark ? "#777" : "#999" }]}>Browse all official publications from Creative Readers Academy</Text>
        </View>
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: isDark ? "#FFF" : "#333" }]}>Recent Publications</Text>
          {publications.map((item) => (
            <View key={item.id} style={[styles.publicationCard, { backgroundColor: isDark ? "#1E1E1E" : "#FFFFFF" }]}>
              <View style={[styles.iconBox, { backgroundColor: isDark ? "#2A2A2A" : "#E8F0FE" }]}>
                <Ionicons name={item.icon} size={24} color="#0C46C4" />
              </View>
              <View style={styles.pubInfo}>
                <Text style={[styles.pubTitle, { color: isDark ? "#FFF" : "#333" }]}>{item.title}</Text>
                <View style={styles.pubMeta}>
                  <View style={[styles.typeBadge, { backgroundColor: isDark ? "#2A2A2A" : "#E8F0FE" }]}>
                    <Text style={styles.typeText}>{item.type}</Text>
                  </View>
                  <Text style={[styles.pubDate, { color: isDark ? "#777" : "#999" }]}>{item.date}</Text>
                </View>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { backgroundColor: "#0C46C4", flexDirection: "row", alignItems: "center", justifyContent: "center", paddingHorizontal: 16, paddingVertical: 16 },
  headerTitleContainer: { flexDirection: "row", alignItems: "center" },
  headerTitle: { fontSize: 16, fontWeight: "700", color: "#FFFFFF", letterSpacing: 1 },
  scrollContainer: { flex: 1 },
  bannerCard: { alignItems: "center", padding: 32, marginBottom: 16, gap: 8 },
  bannerTitle: { fontSize: 18, fontWeight: "700" },
  bannerText: { fontSize: 13, textAlign: "center", lineHeight: 20 },
  section: { paddingHorizontal: 16, paddingBottom: 24 },
  sectionTitle: { fontSize: 16, fontWeight: "700", marginBottom: 12 },
  publicationCard: { borderRadius: 12, padding: 16, marginBottom: 12, flexDirection: "row", alignItems: "center", gap: 14, elevation: 2 },
  iconBox: { width: 48, height: 48, borderRadius: 10, alignItems: "center", justifyContent: "center" },
  pubInfo: { flex: 1 },
  pubTitle: { fontSize: 14, fontWeight: "600", marginBottom: 6 },
  pubMeta: { flexDirection: "row", alignItems: "center", gap: 8 },
  typeBadge: { paddingHorizontal: 8, paddingVertical: 2, borderRadius: 4 },
  typeText: { fontSize: 11, color: "#0C46C4", fontWeight: "600" },
  pubDate: { fontSize: 12 },
});