import React, { useState, useCallback } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Alert,
  ActivityIndicator,
  TextInput,
  Modal,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFocusEffect } from "expo-router";

export default function Attendance() {
  const [isSaving, setIsSaving] = useState(false);
  const [subject, setSubject] = useState("");
  const [showSubjectModal, setShowSubjectModal] = useState(false);
  const [students, setStudents] = useState([
    { id: 1,  name: "Ratanak", present: false, absent: false },
    { id: 2,  name: "Reaksa",  present: false, absent: false },
    { id: 3,  name: "Vuth",    present: false, absent: false },
    { id: 4,  name: "Mony",    present: false, absent: false },
    { id: 5,  name: "Theang",  present: false, absent: false },
    { id: 6,  name: "Neath",   present: false, absent: false },
    { id: 7,  name: "Lyza",    present: false, absent: false },
    { id: 8,  name: "Nita",    present: false, absent: false },
    { id: 9,  name: "Lyheng",  present: false, absent: false },
    { id: 10, name: "Phanith", present: false, absent: false },
    { id: 11, name: "Kimhak",  present: false, absent: false },
    { id: 12, name: "Kimlong", present: false, absent: false },
    { id: 13, name: "Visith",  present: false, absent: false },
  ]);

  // ✅ Load previously saved attendance on screen focus
  useFocusEffect(
    useCallback(() => {
      loadSavedAttendance();
    }, [])
  );

  const loadSavedAttendance = async () => {
    try {
      const stored = await AsyncStorage.getItem("attendanceRecords");
      if (!stored) return;
      const records = JSON.parse(stored);

      // Get today's records
      const todayDate = new Date().toDateString();
      const todayRecords = records.filter(
        (r) => new Date(r.date).toDateString() === todayDate
      );

      if (todayRecords.length === 0) return;

      // Restore subject from today's first record
      if (todayRecords[0]?.subject) {
        setSubject(todayRecords[0].subject);
      }

      // Restore present/absent checkboxes
      setStudents((prev) =>
        prev.map((s) => {
          const record = todayRecords.find((r) => r.name === s.name);
          if (!record) return s;
          return {
            ...s,
            present: record.status === "Present",
            absent: record.status === "Absent",
          };
        })
      );
    } catch (e) {
      console.error(e);
    }
  };

  const togglePresent = (id) => {
    setStudents(students.map((s) =>
      s.id === id ? { ...s, present: !s.present, absent: false } : s
    ));
  };

  const toggleAbsent = (id) => {
    setStudents(students.map((s) =>
      s.id === id ? { ...s, absent: !s.absent, present: false } : s
    ));
  };

  const getCurrentDate = () => {
    const today = new Date();
    const day   = String(today.getDate()).padStart(2, "0");
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const year  = String(today.getFullYear()).slice(-2);
    return `${day}/${month}/${year}`;
  };

  const handleSave = () => {
    if (!subject.trim()) {
      setShowSubjectModal(true);
      return;
    }
    confirmSave();
  };

  const confirmSave = async () => {
    const unmarked = students.filter((s) => !s.present && !s.absent);
    if (unmarked.length > 0) {
      Alert.alert(
        "Unmarked Students",
        `${unmarked.length} student(s) are not marked. Save anyway?`,
        [
          { text: "Cancel", style: "cancel" },
          { text: "Save", onPress: () => saveAttendance() },
        ]
      );
    } else {
      saveAttendance();
    }
  };

  const saveAttendance = async () => {
    setIsSaving(true);
    try {
      const today = new Date().toISOString();
      const todayDate = new Date().toDateString();

      const records = students
        .filter((s) => s.present || s.absent)
        .map((s) => ({
          id:      `${s.id}_${Date.now()}`,
          name:    s.name,
          status:  s.present ? "Present" : "Absent",
          date:    today,
          subject: subject.trim(),
        }));

      const existing = await AsyncStorage.getItem("attendanceRecords");
      const all = existing ? JSON.parse(existing) : [];

      // Remove today's records for this subject to avoid duplicates
      const filtered = all.filter(
        (r) => !(new Date(r.date).toDateString() === todayDate && r.subject === subject.trim())
      );

      await AsyncStorage.setItem(
        "attendanceRecords",
        JSON.stringify([...records, ...filtered])
      );

      // ✅ Do NOT reset — keep checkboxes and subject visible after save
      Alert.alert("Saved!", `Attendance for ${subject} saved successfully.`);
    } catch (e) {
      console.error(e);
      Alert.alert("Error", "Failed to save attendance.");
    } finally {
      setIsSaving(false);
    }
  };

  const presentCount = students.filter((s) => s.present).length;
  const absentCount  = students.filter((s) => s.absent).length;

  return (
    <SafeAreaView style={styles.container}>

      {/* Subject Input Modal */}
      <Modal visible={showSubjectModal} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>Enter Subject</Text>
            <TextInput
              style={styles.modalInput}
              placeholder="e.g., Mathematics"
              value={subject}
              onChangeText={setSubject}
              autoFocus
            />
            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={styles.modalCancel}
                onPress={() => setShowSubjectModal(false)}
              >
                <Text style={styles.modalCancelText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.modalConfirm}
                onPress={() => {
                  setShowSubjectModal(false);
                  if (subject.trim()) confirmSave();
                }}
              >
                <Text style={styles.modalConfirmText}>Continue</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <Image
            source={require("../../assets/Attendance.png")}
            style={styles.headerIcon}
            resizeMode="contain"
          />
          <Text style={styles.headerTitle}>ATTENDANCE</Text>
        </View>
      </View>

      {/* Info Bar */}
      <View style={styles.infoBar}>
        <Text style={styles.infoText}>Class: SD A5</Text>
        <Text style={styles.infoText}>Date: {getCurrentDate()}</Text>
      </View>

      {/* Subject Input */}
      <View style={styles.subjectBar}>
        <Ionicons name="book-outline" size={16} color="#0C46C4" />
        <TextInput
          style={styles.subjectInput}
          placeholder="Enter subject (e.g. Mathematics)"
          placeholderTextColor="#999"
          value={subject}
          onChangeText={setSubject}
        />
      </View>

      {/* Live Count */}
      <View style={styles.countBar}>
        <View style={styles.countItem}>
          <Ionicons name="checkmark-circle" size={16} color="#4CAF50" />
          <Text style={styles.countText}>{presentCount} Present</Text>
        </View>
        <View style={styles.countItem}>
          <Ionicons name="close-circle" size={16} color="#FF5252" />
          <Text style={styles.countText}>{absentCount} Absent</Text>
        </View>
        <View style={styles.countItem}>
          <Ionicons name="ellipse-outline" size={16} color="#999" />
          <Text style={styles.countText}>
            {students.length - presentCount - absentCount} Unmarked
          </Text>
        </View>
      </View>

      {/* Table Header */}
      <View style={styles.tableHeader}>
        <Text style={[styles.tableHeaderText, { flex: 2 }]}>Student Name</Text>
        <Text style={styles.tableHeaderText}>Present</Text>
        <Text style={styles.tableHeaderText}>Absent</Text>
      </View>

      {/* Student List */}
      <ScrollView style={styles.scrollView}>
        {students.map((student) => (
          <View key={student.id} style={styles.studentRow}>
            <Text style={styles.studentName}>{student.name}</Text>

            <TouchableOpacity
              style={styles.checkboxContainer}
              onPress={() => togglePresent(student.id)}
            >
              <View style={[styles.checkbox, student.present && styles.checkboxPresent]}>
                {student.present && <Ionicons name="checkmark" size={16} color="#FFFFFF" />}
              </View>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.checkboxContainer}
              onPress={() => toggleAbsent(student.id)}
            >
              <View style={[styles.checkbox, student.absent && styles.checkboxAbsent]}>
                {student.absent && <Ionicons name="checkmark" size={16} color="#FFFFFF" />}
              </View>
            </TouchableOpacity>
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
            <Text style={styles.saveButtonText}>Save Attendance</Text>
          )}
        </TouchableOpacity>
      </View>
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
  headerIcon: { width: 26, height: 26, tintColor: "#FFFFFF", marginRight: 8 },
  headerTitle: { color: "#FFFFFF", fontSize: 18, fontWeight: "bold", letterSpacing: 2 },
  infoBar: {
    backgroundColor: "#5373cc",
    padding: 12,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  infoText: { color: "#FFFFFF", fontSize: 14 },
  subjectBar: {
    backgroundColor: "#FFFFFF",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#E0E0E0",
    gap: 8,
  },
  subjectInput: { flex: 1, fontSize: 14, color: "#333", paddingVertical: 4 },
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
    backgroundColor: "#FFFFFF",
    padding: 14,
    flexDirection: "row",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#E0E0E0",
  },
  studentName: { flex: 2, fontSize: 14, color: "#333" },
  checkboxContainer: { flex: 1, alignItems: "center" },
  checkbox: {
    width: 26, height: 26,
    borderWidth: 2, borderColor: "#757575",
    borderRadius: 4,
    alignItems: "center", justifyContent: "center",
    backgroundColor: "#FFF",
  },
  checkboxPresent: { backgroundColor: "#4CAF50", borderColor: "#4CAF50" },
  checkboxAbsent:  { backgroundColor: "#FF5252", borderColor: "#FF5252" },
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
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    alignItems: "center",
    justifyContent: "center",
  },
  modalBox: { backgroundColor: "#FFFFFF", borderRadius: 12, padding: 24, width: "80%" },
  modalTitle: { fontSize: 16, fontWeight: "700", color: "#333", marginBottom: 16 },
  modalInput: {
    borderWidth: 1, borderColor: "#D0D0D0",
    borderRadius: 8, padding: 12,
    fontSize: 14, marginBottom: 16,
  },
  modalButtons: { flexDirection: "row", gap: 12 },
  modalCancel: {
    flex: 1, borderWidth: 1, borderColor: "#D0D0D0",
    borderRadius: 8, paddingVertical: 10, alignItems: "center",
  },
  modalCancelText: { color: "#666", fontWeight: "600" },
  modalConfirm: {
    flex: 1, backgroundColor: "#0C46C4",
    borderRadius: 8, paddingVertical: 10, alignItems: "center",
  },
  modalConfirmText: { color: "#FFFFFF", fontWeight: "600" },
});