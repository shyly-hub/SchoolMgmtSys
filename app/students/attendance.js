import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  StatusBar,
  ScrollView,
} from "react-native";
import React from "react";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "../../themes/use-theme";

export default function StudentAttendanceScreen() {
  const theme = useTheme();
  const isDark = theme.current === "dark";

  const attendanceData = [
    { date: "2024-03-18", status: "Present", subject: "Mathematics" },
    { date: "2024-03-17", status: "Present", subject: "English" },
    { date: "2024-03-16", status: "Present", subject: "Science" },
    { date: "2024-03-15", status: "Absent", subject: "History" },
    { date: "2024-03-14", status: "Present", subject: "Mathematics" },
    { date: "2024-03-13", status: "Present", subject: "Physics" },
    { date: "2024-03-12", status: "Present", subject: "Chemistry" },
    { date: "2024-03-11", status: "Present", subject: "English" },
  ];

  const totalDays = attendanceData.length;
  const presentDays = attendanceData.filter((item) => item.status === "Present").length;
  const attendancePercentage = ((presentDays / totalDays) * 100).toFixed(1);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: isDark ? "#121212" : "#F5F5F5" }]}>
      <StatusBar barStyle="light-content" backgroundColor="#0C46C4" />

      <View style={styles.header}>
        <View style={styles.headerTitleContainer}>
          <Ionicons name="checkmark-done" size={20} color="#FFFFFF" style={{ marginRight: 8 }} />
          <Text style={styles.headerTitle}>ATTENDANCE</Text>
        </View>
      </View>

      <View style={[styles.summaryCard, { backgroundColor: isDark ? "#1E1E1E" : "#FFFFFF" }]}>
        <Text style={[styles.summaryTitle, { color: isDark ? "#FFFFFF" : "#333" }]}>Attendance Summary</Text>
        <View style={styles.summaryStats}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{attendancePercentage}%</Text>
            <Text style={[styles.statLabel, { color: isDark ? "#AAA" : "#666" }]}>Attendance</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{presentDays}</Text>
            <Text style={[styles.statLabel, { color: isDark ? "#AAA" : "#666" }]}>Present</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{totalDays - presentDays}</Text>
            <Text style={[styles.statLabel, { color: isDark ? "#AAA" : "#666" }]}>Absent</Text>
          </View>
        </View>
      </View>

      <ScrollView style={styles.scrollContainer}>
        {attendanceData.map((item, index) => (
          <View key={index} style={[styles.attendanceItem, { backgroundColor: isDark ? "#1E1E1E" : "#FFFFFF" }]}>
            <View style={styles.attendanceLeft}>
              <View
                style={[
                  styles.statusIndicator,
                  { backgroundColor: item.status === "Present" ? "#4CAF50" : "#FF5252" },
                ]}
              />
              <View style={styles.attendanceInfo}>
                <Text style={[styles.subjectText, { color: isDark ? "#FFFFFF" : "#333" }]}>{item.subject}</Text>
                <Text style={[styles.dateText, { color: isDark ? "#777" : "#999" }]}>{item.date}</Text>
              </View>
            </View>
            <View
              style={[
                styles.statusBadge,
                { backgroundColor: item.status === "Present" ? "#E8F5E9" : "#FFEBEE" },
              ]}
            >
              <Text
                style={[
                  styles.statusText,
                  { color: item.status === "Present" ? "#4CAF50" : "#FF5252" },
                ]}
              >
                {item.status}
              </Text>
            </View>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    backgroundColor: "#0C46C4",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  headerTitleContainer: { flexDirection: "row", alignItems: "center" },
  headerTitle: { fontSize: 18, fontWeight: "700", color: "#FFFFFF", letterSpacing: 1 },
  summaryCard: {
    margin: 16,
    padding: 20,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  summaryTitle: { fontSize: 16, fontWeight: "700", marginBottom: 16 },
  summaryStats: { flexDirection: "row", justifyContent: "space-around" },
  statItem: { alignItems: "center" },
  statValue: { fontSize: 24, fontWeight: "700", color: "#0C46C4", marginBottom: 4 },
  statLabel: { fontSize: 12 },
  scrollContainer: { flex: 1, paddingHorizontal: 16 },
  attendanceItem: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  attendanceLeft: { flexDirection: "row", alignItems: "center", flex: 1 },
  statusIndicator: { width: 4, height: 40, borderRadius: 2, marginRight: 12 },
  attendanceInfo: { flex: 1 },
  subjectText: { fontSize: 15, fontWeight: "600", marginBottom: 4 },
  dateText: { fontSize: 12 },
  statusBadge: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 12 },
  statusText: { fontSize: 12, fontWeight: "600" },
});