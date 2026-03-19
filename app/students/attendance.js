import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  StatusBar,
  ScrollView,
  ActivityIndicator,
} from "react-native";
import React, { useState, useCallback } from "react";
import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useTheme } from "../../themes/use-theme";

export default function StudentAttendanceScreen() {
  const theme = useTheme();
  const isDark = theme.current === "dark";

  const [attendanceData, setAttendanceData] = useState([]);
  const [loading, setLoading] = useState(true);

  useFocusEffect(
    useCallback(() => {
      loadAttendance();
    }, [])
  );

  const loadAttendance = async () => {
    try {
      const stored = await AsyncStorage.getItem("attendanceRecords");
      setAttendanceData(stored ? JSON.parse(stored) : []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const totalDays = attendanceData.length;
  const presentDays = attendanceData.filter((item) => item.status === "Present").length;
  const absentDays = totalDays - presentDays;
  const attendancePercentage =
    totalDays > 0 ? ((presentDays / totalDays) * 100).toFixed(1) : "0.0";

  const formatDate = (dateStr) => {
    if (!dateStr) return "";
    return new Date(dateStr).toLocaleDateString("en-US", {
      month: "short", day: "numeric", year: "numeric",
    });
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: isDark ? "#121212" : "#F5F5F5" }]}>
      <StatusBar barStyle="light-content" backgroundColor="#0C46C4" />

      <View style={styles.header}>
        <View style={styles.headerTitleContainer}>
          <Ionicons name="checkmark-done" size={20} color="#FFFFFF" style={{ marginRight: 8 }} />
          <Text style={styles.headerTitle}>ATTENDANCE</Text>
        </View>
      </View>

      {loading ? (
        <View style={styles.centered}>
          <ActivityIndicator size="large" color="#0C46C4" />
        </View>
      ) : (
        <>
          {/* Summary Card */}
          <View style={[styles.summaryCard, { backgroundColor: isDark ? "#1E1E1E" : "#FFFFFF" }]}>
            <Text style={[styles.summaryTitle, { color: isDark ? "#FFF" : "#333" }]}>
              Attendance Summary
            </Text>
            {totalDays === 0 ? (
              <Text style={[styles.noDataText, { color: isDark ? "#777" : "#999" }]}>
                No attendance records yet
              </Text>
            ) : (
              <View style={styles.summaryStats}>
                <View style={styles.statItem}>
                  <Text style={[styles.statValue, { color: "#0C46C4" }]}>{attendancePercentage}%</Text>
                  <Text style={[styles.statLabel, { color: isDark ? "#AAA" : "#666" }]}>Attendance</Text>
                </View>
                <View style={[styles.statDivider, { backgroundColor: isDark ? "#333" : "#F0F0F0" }]} />
                <View style={styles.statItem}>
                  <Text style={[styles.statValue, { color: "#4CAF50" }]}>{presentDays}</Text>
                  <Text style={[styles.statLabel, { color: isDark ? "#AAA" : "#666" }]}>Present</Text>
                </View>
                <View style={[styles.statDivider, { backgroundColor: isDark ? "#333" : "#F0F0F0" }]} />
                <View style={styles.statItem}>
                  <Text style={[styles.statValue, { color: "#FF5252" }]}>{absentDays}</Text>
                  <Text style={[styles.statLabel, { color: isDark ? "#AAA" : "#666" }]}>Absent</Text>
                </View>
              </View>
            )}
          </View>

          {/* Attendance List */}
          {attendanceData.length === 0 ? (
            <View style={styles.centered}>
              <Ionicons name="calendar-outline" size={64} color="#CCC" />
              <Text style={[styles.emptyTitle, { color: isDark ? "#FFF" : "#333" }]}>No Records Yet</Text>
              <Text style={[styles.emptyText, { color: isDark ? "#777" : "#999" }]}>
                Your teacher hasn't recorded any attendance yet.
              </Text>
            </View>
          ) : (
            <ScrollView style={styles.scrollContainer}>
              {attendanceData.map((item, index) => (
                <View
                  key={index}
                  style={[styles.attendanceItem, { backgroundColor: isDark ? "#1E1E1E" : "#FFFFFF" }]}
                >
                  <View style={styles.attendanceLeft}>
                    <View
                      style={[
                        styles.statusIndicator,
                        { backgroundColor: item.status === "Present" ? "#4CAF50" : "#FF5252" },
                      ]}
                    />
                    <View style={styles.attendanceInfo}>
                      <Text style={[styles.studentName, { color: isDark ? "#FFF" : "#333" }]}>
                        {item.name}
                      </Text>
                      <Text style={[styles.subjectText, { color: isDark ? "#AAA" : "#666" }]}>
                        {item.subject || "General"}
                      </Text>
                      <Text style={[styles.dateText, { color: isDark ? "#777" : "#999" }]}>
                        {formatDate(item.date)}
                      </Text>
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
          )}
        </>
      )}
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
  centered: { flex: 1, alignItems: "center", justifyContent: "center", padding: 40 },
  emptyTitle: { fontSize: 18, fontWeight: "700", marginTop: 16 },
  emptyText: { fontSize: 14, textAlign: "center", marginTop: 8, lineHeight: 22 },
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
  noDataText: { fontSize: 14, textAlign: "center" },
  summaryStats: { flexDirection: "row", justifyContent: "space-around", alignItems: "center" },
  statItem: { alignItems: "center" },
  statValue: { fontSize: 24, fontWeight: "700", marginBottom: 4 },
  statLabel: { fontSize: 12 },
  statDivider: { width: 1, height: 40 },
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
  statusIndicator: { width: 4, height: 50, borderRadius: 2, marginRight: 12 },
  attendanceInfo: { flex: 1 },
  studentName: { fontSize: 15, fontWeight: "700", marginBottom: 2 },
  subjectText: { fontSize: 13, marginBottom: 2 },
  dateText: { fontSize: 12 },
  statusBadge: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 12 },
  statusText: { fontSize: 12, fontWeight: "600" },
});