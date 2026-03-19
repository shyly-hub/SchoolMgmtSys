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
import React, { useState, useCallback } from "react";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Stack, useFocusEffect } from "expo-router";

const STUDENTS = [
  { id: 1,  name: "Ratanak" },
  { id: 2,  name: "Reaksa" },
  { id: 3,  name: "Vuth" },
  { id: 4,  name: "Mony" },
  { id: 5,  name: "Theang" },
  { id: 6,  name: "Neath" },
  { id: 7,  name: "Lyza" },
  { id: 8,  name: "Nita" },
  { id: 9,  name: "Lyheng" },
  { id: 10, name: "Phanith" },
  { id: 11, name: "Kimhak" },
  { id: 12, name: "Kimlong" },
  { id: 13, name: "Visith" },
];

export default function AddMarksScreen() {
  const [marks, setMarks] = useState(
    STUDENTS.reduce((acc, s) => ({ ...acc, [s.id]: "" }), {})
  );
  const [isSaving, setIsSaving] = useState(false);
  const [loading, setLoading] = useState(true);

  // ✅ Load saved marks every time screen is focused
  useFocusEffect(
    useCallback(() => {
      loadMarks();
    }, [])
  );

  const loadMarks = async () => {
    try {
      const stored = await AsyncStorage.getItem("marksRecords");
      if (stored) {
        const records = JSON.parse(stored);

        // Find the most recent record for each student
        const restored = STUDENTS.reduce((acc, s) => {
          const record = records.find((r) => r.name === s.name);
          return { ...acc, [s.id]: record ? record.marks === "—" ? "" : record.marks : "" };
        }, {});

        setMarks(restored);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const getCurrentDate = () => {
    const today = new Date();
    const day   = String(today.getDate()).padStart(2, "0");
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const year  = String(today.getFullYear()).slice(-2);
    return `${day}/${month}/${year}`;
  };

  const handleSave = async () => {
    const unmarked = STUDENTS.filter((s) => marks[s.id].trim() === "");
    if (unmarked.length > 0) {
      Alert.alert(
        "Empty Marks",
        `${unmarked.length} student(s) have no marks entered. Save anyway?`,
        [
          { text: "Cancel", style: "cancel" },
          { text: "Save", onPress: () => saveMarks() },
        ]
      );
    } else {
      saveMarks();
    }
  };

  const saveMarks = async () => {
    setIsSaving(true);
    try {
      const records = STUDENTS.map((s) => ({
        id:    `${s.id}_${Date.now()}`,
        name:  s.name,
        marks: marks[s.id].trim() || "—",
        date:  new Date().toISOString(),
        class: "SD A5",
      }));

      const existing = await AsyncStorage.getItem("marksRecords");
      const all = existing ? JSON.parse(existing) : [];

      // Remove old records for same students to avoid duplicates
      const filtered = all.filter(
        (r) => !STUDENTS.find((s) => s.name === r.name)
      );

      await AsyncStorage.setItem(
        "marksRecords",
        JSON.stringify([...records, ...filtered])
      );

      Alert.alert("Saved!", "Marks have been recorded successfully.");
    } catch (e) {
      console.error(e);
      Alert.alert("Error", "Failed to save marks.");
    } finally {
      setIsSaving(false);
    }
  };

  const filledCount = STUDENTS.filter((s) => marks[s.id].trim() !== "").length;

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <Stack.Screen options={{ headerShown: false }} />
        <View style={styles.header}>
          <View style={styles.headerContent}>
            <Ionicons name="create" size={22} color="#FFFFFF" style={{ marginRight: 8 }} />
            <Text style={styles.headerTitle}>ADD MARKS</Text>
          </View>
        </View>
        <View style={styles.centered}>
          <ActivityIndicator size="large" color="#1f45bd" />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />
      <StatusBar barStyle="light-content" backgroundColor="#1f45bd" />

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <Ionicons name="create" size={22} color="#FFFFFF" style={{ marginRight: 8 }} />
          <Text style={styles.headerTitle}>ADD MARKS</Text>
        </View>
      </View>

      {/* Info Bar */}
      <View style={styles.infoBar}>
        <Text style={styles.infoText}>Class: SD A5</Text>
        <Text style={styles.infoText}>Date: {getCurrentDate()}</Text>
      </View>

      {/* Live count */}
      <View style={styles.countBar}>
        <View style={styles.countItem}>
          <Ionicons name="checkmark-circle" size={16} color="#4CAF50" />
          <Text style={styles.countText}>{filledCount} Filled</Text>
        </View>
        <View style={styles.countItem}>
          <Ionicons name="ellipse-outline" size={16} color="#999" />
          <Text style={styles.countText}>{STUDENTS.length - filledCount} Remaining</Text>
        </View>
        <View style={styles.countItem}>
          <Ionicons name="people" size={16} color="#5373cc" />
          <Text style={styles.countText}>{STUDENTS.length} Total</Text>
        </View>
      </View>

      {/* Table Header */}
      <View style={styles.tableHeader}>
        <Text style={[styles.tableHeaderText, { flex: 2, textAlign: "left" }]}>Student Name</Text>
        <Text style={styles.tableHeaderText}>Marks</Text>
      </View>

      {/* Student List */}
      <ScrollView style={styles.scrollView}>
        {STUDENTS.map((student, index) => (
          <View
            key={student.id}
            style={[
              styles.studentRow,
              { backgroundColor: index % 2 === 0 ? "#FFFFFF" : "#F7F9FF" },
            ]}
          >
            <View style={styles.nameCell}>
              <View style={styles.numberBadge}>
                <Text style={styles.numberText}>{student.id}</Text>
              </View>
              <Text style={styles.studentName}>{student.name}</Text>
            </View>

            <View style={styles.marksCell}>
              <TextInput
                style={[
                  styles.marksInput,
                  marks[student.id].trim() !== "" && styles.marksInputFilled,
                ]}
                placeholder="—"
                placeholderTextColor="#CCC"
                keyboardType="numeric"
                maxLength={3}
                value={marks[student.id]}
                onChangeText={(val) =>
                  setMarks((prev) => ({ ...prev, [student.id]: val }))
                }
              />
            </View>
          </View>
        ))}
      </ScrollView>

      {/* Save Button */}
      <View style={styles.saveContainer}>
        <TouchableOpacity
          style={[styles.saveButton, isSaving && styles.saveButtonDisabled]}
          onPress={handleSave}
          disabled={isSaving}
        >
          {isSaving ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text style={styles.saveButtonText}>Save Marks</Text>
          )}
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F5F5F5" },
  centered: { flex: 1, alignItems: "center", justifyContent: "center" },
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
  countBar: {
    backgroundColor: "#FFFFFF",
    flexDirection: "row",
    justifyContent: "space-around",
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#F0F0F0",
  },
  countItem: { flexDirection: "row", alignItems: "center", gap: 4 },
  countText: { fontSize: 13, color: "#555", fontWeight: "500" },
  tableHeader: {
    backgroundColor: "#5373cc",
    padding: 10,
    flexDirection: "row",
    alignItems: "center",
  },
  tableHeaderText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "bold",
    flex: 1,
    textAlign: "center",
  },
  scrollView: { flex: 1 },
  studentRow: {
    padding: 12,
    flexDirection: "row",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#E8EDF8",
  },
  nameCell: { flex: 2, flexDirection: "row", alignItems: "center", gap: 10 },
  numberBadge: {
    width: 26, height: 26, borderRadius: 13,
    backgroundColor: "#E8EDF8",
    alignItems: "center", justifyContent: "center",
  },
  numberText: { fontSize: 12, fontWeight: "700", color: "#5373cc" },
  studentName: { fontSize: 14, color: "#5373cc", fontWeight: "600" },
  marksCell: { flex: 1, alignItems: "center" },
  marksInput: {
    width: 64, height: 36,
    borderWidth: 1.5, borderColor: "#D0D0D0",
    borderRadius: 8, textAlign: "center",
    fontSize: 15, fontWeight: "600",
    color: "#333", backgroundColor: "#FAFAFA",
  },
  marksInputFilled: {
    borderColor: "#5373cc",
    backgroundColor: "#EEF1FF",
    color: "#1f45bd",
  },
  saveContainer: {
    padding: 16,
    backgroundColor: "#FFFFFF",
    borderTopWidth: 1,
    borderTopColor: "#E0E0E0",
  },
  saveButton: {
    backgroundColor: "#1f45bd",
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: "center",
  },
  saveButtonDisabled: { backgroundColor: "#90caf9" },
  saveButtonText: { color: "#FFFFFF", fontSize: 16, fontWeight: "600" },
});