import { Image, StyleSheet, View } from "react-native";
import React from "react";
import { useRouter } from "expo-router";
import ImageButton from "../../components/image-button";

export default function TeacherHomeScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Image
        source={require("../../assets/app-bg-white.png")}
        style={{ width: "100%", height: "100%" }}
      />

      <View style={styles.overlay}>
        {/* Logo */}
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
          <Image
            source={require("../../assets/spl-icon.png")}
            style={{ width: 120, height: 200, objectFit: "contain" }}
          />
        </View>

        <View style={{ marginTop: 60 }} />

        {/* Row 1 */}
        <View style={styles.row}>
          <ImageButton text="Attendance" icon={require("../../assets/Attendance.png")} onPress={() => router.push("/teachers/attendance")} isDark={false} />
          <ImageButton text="Homework" icon={require("../../assets/Homework.png")} onPress={() => router.push("/teachers/homework")} isDark={false} />
          <ImageButton text="Result" icon={require("../../assets/Exam.png")} onPress={() => router.push("/teachers/result")} isDark={false} />
        </View>

        {/* Row 2 */}
        <View style={[styles.row, { marginTop: 28 }]}>
          <ImageButton text="Exam Routine" icon={require("../../assets/Exam.png")} onPress={() => router.push("/teachers/exam-routine")} isDark={false} />
          <ImageButton text="Solution" icon={require("../../assets/Idea Sharing.png")} onPress={() => router.push("/teachers/solution")} isDark={false} />
          <ImageButton text="Notice & Event" icon={require("../../assets/Questions.png")} onPress={() => router.push("/teachers/notice&event")} isDark={false} />
        </View>

        {/* Row 3 — Add User only */}
        <View style={[styles.rowLeft, { marginTop: 28 }]}>
          <ImageButton text="Add User" icon={require("../../assets/Add User Male.png")} onPress={() => router.push("/teachers/add-account")} isDark={false} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center" },
  overlay: { position: "absolute", flexDirection: "column", width: "100%", top: 80 },
  row: { flexDirection: "row", justifyContent: "space-between" },
  rowLeft: { flexDirection: "row", justifyContent: "flex-start", marginLeft: 18 },
});