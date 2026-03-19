import { Image, StyleSheet, View, TouchableOpacity } from "react-native";
import React, { useState } from "react";
import { useTheme } from "../../themes/use-theme";
import { useRouter } from "expo-router";
import ImageButton from "../../components/image-button";
import StudentNavMenu from "../../components/StudentNavMenu";
import { Ionicons } from "@expo/vector-icons";

export default function StudentHomeScreen() {
  const theme = useTheme();
  const isDark = theme.current === "dark";
  const router = useRouter();
  const [menuVisible, setMenuVisible] = useState(false);

  // Light mode: original background image
  // Dark mode: solid dark color
  if (!isDark) {
    return (
      <View style={styles.container}>
        <Image
          source={require("../../assets/app-bg-white.png")}
          style={{ width: "100%", height: "100%" }}
        />

        <TouchableOpacity
          style={[styles.menuButton, { backgroundColor: "rgba(255,255,255,0.7)" }]}
          onPress={() => setMenuVisible(true)}
        >
          <Ionicons name="menu" size={32} color="#333" />
        </TouchableOpacity>

        <View style={styles.overlay}>
          <View style={styles.logoContainer}>
            <Image
              source={require("../../assets/spl-icon.png")}
              style={{ width: 120, height: 200, objectFit: "contain" }}
            />
          </View>
          <View style={{ marginTop: 60 }} />
          <View style={styles.row}>
            <ImageButton text="Attendance" icon={require("../../assets/Attendance.png")} onPress={() => router.push("/students/attendance")} />
            <ImageButton text="Homework" icon={require("../../assets/Homework.png")} onPress={() => router.push("/students/homework")} />
            <ImageButton text="Result" icon={require("../../assets/Exam.png")} onPress={() => router.push("/students/result")} />
          </View>
          <View style={[styles.row, { marginTop: 28 }]}>
            <ImageButton text="Exam Routine" icon={require("../../assets/Exam.png")} onPress={() => router.push("/students/exam-routine")} />
            <ImageButton text="Solution" icon={require("../../assets/Idea Sharing.png")} onPress={() => router.push("/students/solution")} />
            <ImageButton text="Quiz" icon={require("../../assets/Questions.png")} onPress={() => router.push("/students/quiz")} />
          </View>
        </View>

        <StudentNavMenu visible={menuVisible} onClose={() => setMenuVisible(false)} />
      </View>
    );
  }

  // Dark mode
  return (
    <View style={[styles.container, { backgroundColor: "#1A1A2E" }]}>

      {/* Dark teal decorative shapes */}
      <View style={[styles.topCircle, { backgroundColor: "#0D3B3B" }]} />
      <View style={[styles.topCircleSmall, { backgroundColor: "#0D3B3B" }]} />

      <TouchableOpacity
        style={[styles.menuButton, { backgroundColor: "rgba(255,255,255,0.15)" }]}
        onPress={() => setMenuVisible(true)}
      >
        <Ionicons name="menu" size={32} color="#FFFFFF" />
      </TouchableOpacity>

      <View style={styles.overlay}>
        <View style={styles.logoContainer}>
          <Image
            source={require("../../assets/spl-icon.png")}
            style={{ width: 120, height: 200, objectFit: "contain" }}
          />
        </View>
        <View style={{ marginTop: 60 }} />
        <View style={styles.row}>
          <ImageButton text="Attendance" icon={require("../../assets/Attendance.png")} onPress={() => router.push("/students/attendance")} isDark={true} />
          <ImageButton text="Homework" icon={require("../../assets/Homework.png")} onPress={() => router.push("/students/homework")} isDark={true} />
          <ImageButton text="Result" icon={require("../../assets/Exam.png")} onPress={() => router.push("/students/result")} isDark={true} />
        </View>
        <View style={[styles.row, { marginTop: 28 }]}>
          <ImageButton text="Exam Routine" icon={require("../../assets/Exam.png")} onPress={() => router.push("/students/exam-routine")} isDark={true} />
          <ImageButton text="Solution" icon={require("../../assets/Idea Sharing.png")} onPress={() => router.push("/students/solution")} isDark={true} />
          <ImageButton text="Quiz" icon={require("../../assets/Questions.png")} onPress={() => router.push("/students/quiz")} isDark={true} />
        </View>
      </View>

      <StudentNavMenu visible={menuVisible} onClose={() => setMenuVisible(false)} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  menuButton: {
    position: "absolute",
    top: 50,
    left: 1,
    zIndex: 10,
    padding: 8,
    borderRadius: 8,
  },
  overlay: {
    position: "absolute",
    flex: 1,
    flexDirection: "column",
    width: "100%",
    top: 80,
  },
  logoContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  // Dark mode decorative shapes
  topCircle: {
    position: "absolute",
    width: 420,
    height: 420,
    borderRadius: 210,
    top: -120,
    left: -60,
  },
  topCircleSmall: {
    position: "absolute",
    width: 200,
    height: 200,
    borderRadius: 100,
    top: 60,
    right: -40,
  },
});