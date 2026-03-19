import { StyleSheet, Text, View, SafeAreaView, StatusBar, ScrollView } from "react-native";
import React from "react";
import { Ionicons } from "@expo/vector-icons";
import { Stack } from "expo-router";
import { useTheme } from "../../themes/use-theme";

export default function SchoolProfileScreen() {
  const theme = useTheme();
  const isDark = theme.current === "dark";

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: isDark ? "#121212" : "#F5F5F5" }]}>
      <Stack.Screen options={{ headerShown: false }} />
      <StatusBar barStyle="light-content" backgroundColor="#0C46C4" />
      <View style={styles.header}>
        <View style={styles.headerTitleContainer}>
          <Ionicons name="business" size={20} color="#FFFFFF" style={{ marginRight: 8 }} />
          <Text style={styles.headerTitle}>PROFILE OF SCHOOL</Text>
        </View>
      </View>
      <ScrollView style={styles.scrollContainer}>
        <View style={[styles.logoContainer, { backgroundColor: isDark ? "#1E1E1E" : "#FFFFFF" }]}>
          <View style={[styles.logoCircle, { backgroundColor: isDark ? "#2A2A2A" : "#E8F0FE" }]}>
            <Ionicons name="school" size={60} color="#0C46C4" />
          </View>
          <Text style={[styles.schoolName, { color: isDark ? "#FFF" : "#333" }]}>Creative Readers Academy</Text>
          <Text style={[styles.schoolMotto, { color: isDark ? "#777" : "#999" }]}>"Excellence in Education"</Text>
        </View>
        <View style={[styles.infoCard, { backgroundColor: isDark ? "#1E1E1E" : "#FFFFFF" }]}>
          <Text style={[styles.sectionTitle, { color: isDark ? "#FFF" : "#333" }]}>School Information</Text>
          {[
            { icon: "location-outline", label: "Address", value: "Phnom Penh, Cambodia" },
            { icon: "call-outline", label: "Phone", value: "+885-01-4567890" },
            { icon: "mail-outline", label: "Email", value: "info@creativereaders.edu.np" },
            { icon: "globe-outline", label: "Website", value: "www.creativereaders.edu.np" },
            { icon: "calendar-outline", label: "Established", value: "2005" },
          ].map((row, i, arr) => (
            <View key={row.label}>
              <View style={styles.infoRow}>
                <Ionicons name={row.icon} size={20} color="#0C46C4" />
                <View style={styles.infoText}>
                  <Text style={[styles.infoLabel, { color: isDark ? "#777" : "#999" }]}>{row.label}</Text>
                  <Text style={[styles.infoValue, { color: isDark ? "#FFF" : "#333" }]}>{row.value}</Text>
                </View>
              </View>
              {i < arr.length - 1 && <View style={[styles.divider, { backgroundColor: isDark ? "#333" : "#F0F0F0" }]} />}
            </View>
          ))}
        </View>
        <View style={[styles.infoCard, { backgroundColor: isDark ? "#1E1E1E" : "#FFFFFF" }]}>
          <Text style={[styles.sectionTitle, { color: isDark ? "#FFF" : "#333" }]}>About</Text>
          <Text style={[styles.aboutText, { color: isDark ? "#AAA" : "#666" }]}>
            Creative Readers Academy is a premier educational institution dedicated to nurturing young minds and fostering academic excellence. Our school provides a holistic learning environment where students are encouraged to explore, innovate, and grow.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { backgroundColor: "#0C46C4", flexDirection: "row", alignItems: "center", justifyContent: "center", paddingHorizontal: 16, paddingVertical: 16 },
  headerTitleContainer: { flexDirection: "row", alignItems: "center" },
  headerTitle: { fontSize: 18, fontWeight: "700", color: "#FFFFFF", letterSpacing: 1 },
  scrollContainer: { flex: 1 },
  logoContainer: { alignItems: "center", paddingVertical: 32, marginBottom: 16 },
  logoCircle: { width: 110, height: 110, borderRadius: 55, alignItems: "center", justifyContent: "center", marginBottom: 16, borderWidth: 3, borderColor: "#0C46C4" },
  schoolName: { fontSize: 20, fontWeight: "700", marginBottom: 6 },
  schoolMotto: { fontSize: 14, fontStyle: "italic" },
  infoCard: { borderRadius: 12, padding: 20, marginHorizontal: 16, marginBottom: 16, elevation: 3 },
  sectionTitle: { fontSize: 16, fontWeight: "700", marginBottom: 16 },
  infoRow: { flexDirection: "row", alignItems: "flex-start", gap: 12, paddingVertical: 4 },
  infoText: { flex: 1 },
  infoLabel: { fontSize: 12, marginBottom: 2 },
  infoValue: { fontSize: 14, fontWeight: "500" },
  divider: { height: 1, marginVertical: 10 },
  aboutText: { fontSize: 14, lineHeight: 22 },
});