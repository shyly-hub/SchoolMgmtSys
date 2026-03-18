import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image, // ✅ Fixed: added Image import
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

export default function Attendance() {
  const [students, setStudents] = useState([
    { id: 1, name: "Ratanak", present: false, absent: false },
    { id: 2, name: "Reaksa", present: false, absent: false },
    { id: 3, name: "Vuth", present: false, absent: false },
    { id: 4, name: "Mony", present: false, absent: false },
    { id: 5, name: "Theang", present: false, absent: false },
    { id: 6, name: "Neath", present: false, absent: false },
    { id: 7, name: "Lyza", present: false, absent: false },
    { id: 8, name: "Nita", present: false, absent: false },
    { id: 9, name: "Lyheng", present: false, absent: false },
    { id: 10, name: "Phanith", present: false, absent: false },
    { id: 11, name: "Kimhak", present: false, absent: false },
    { id: 12, name: "Kimlong", present: false, absent: false },
    { id: 13, name: "Visith", present: false, absent: false },
  ]);

  const togglePresent = (id) => {
    setStudents(
      students.map((student) =>
        student.id === id
          ? { ...student, present: !student.present, absent: false }
          : student,
      ),
    );
  };

  const toggleAbsent = (id) => {
    setStudents(
      students.map((student) =>
        student.id === id
          ? { ...student, absent: !student.absent, present: false }
          : student,
      ),
    );
  };

  const getCurrentDate = () => {
    const today = new Date();
    const day = String(today.getDate()).padStart(2, "0");
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const year = String(today.getFullYear()).slice(-2);
    return `${day}/${month}/${year}`;
  };

  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <Image
            source={require("../../assets/Attendance.png")}
            style={styles.headerIcon} // ✅ Fixed: added headerIcon style below
            resizeMode="contain"
          />
          <Text style={styles.headerTitle}>ATTENDANCE</Text>
        </View>
      </View>

      {/* Class and Date Info */}
      <View style={styles.infoBar}>
        <Text style={styles.infoText}>Class: SD A5</Text>
        <Text style={styles.infoText}>Date: {getCurrentDate()}</Text>
      </View>

      {/* Table Header */}
      <View style={styles.tableHeader}>
        <Text style={styles.tableHeaderText}>Student Name</Text>
        <Text style={styles.tableHeaderText}>Present</Text>
        <Text style={styles.tableHeaderText}>Absent</Text>
      </View>

      {/* Student List */}
      <ScrollView style={styles.scrollView}>
        {students.map((student) => (
          <View key={student.id} style={styles.studentRow}>
            <Text style={styles.studentName}>{student.name}</Text>

            {/* Present Checkbox */}
            <TouchableOpacity
              style={styles.checkboxContainer}
              onPress={() => togglePresent(student.id)}
            >
              <View
                style={[
                  styles.checkbox,
                  student.present && styles.checkboxChecked,
                ]}
              >
                {student.present && (
                  <Ionicons name="checkmark" size={16} color="#0D47A1" />
                )}
              </View>
            </TouchableOpacity>

            {/* Absent Checkbox */}
            <TouchableOpacity
              style={styles.checkboxContainer}
              onPress={() => toggleAbsent(student.id)}
            >
              <View
                style={[
                  styles.checkbox,
                  student.absent && styles.checkboxChecked,
                ]}
              >
                {student.absent && (
                  <Ionicons name="checkmark" size={16} color="#0D47A1" />
                )}
              </View>
            </TouchableOpacity>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
  },
  header: {
    backgroundColor: "#1f45bd",
    padding: 15,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center", // centers the title block
  },
  headerContent: {
    flexDirection: "row",
    alignItems: "center",
  },
  headerIcon: {
    width: 26,
    height: 26,
    tintColor: "#FFFFFF", // ✅ Fixed: added headerIcon style, makes icon white
    marginRight: 8,
  },
  headerTitle: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "bold",
    letterSpacing: 2,
  },
  infoBar: {
    backgroundColor: "#5373cc",
    padding: 12,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  infoText: {
    color: "#FFFFFF",
    fontSize: 14,
  },
  tableHeader: {
    backgroundColor: "#5373cc",
    padding: 3,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  tableHeaderText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "bold",
    flex: 1,
    textAlign: "center",
  },
  scrollView: {
    flex: 1,
  },
  studentRow: {
    backgroundColor: "#FFFFFF",
    padding: 15,
    flexDirection: "row",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#E0E0E0",
  },
  studentName: {
    flex: 1,
    fontSize: 14,
    color: "#333",
  },
  checkboxContainer: {
    flex: 1,
    alignItems: "center",
  },
  checkbox: {
    width: 24,
    height: 24,
    borderWidth: 2,
    borderColor: "#757575",
    borderRadius: 4,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFF",
  },
  checkboxChecked: {
    backgroundColor: "#E3F2FD",
    borderColor: "#0D47A1",
  },
});