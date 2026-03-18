import { Image, StyleSheet, Text, View, TouchableOpacity } from "react-native";
import React, { useState } from "react";
import { useTheme } from "../../themes/use-theme";
import { useRouter } from "expo-router";
import ImageButton from "../../components/image-button";
import StudentNavMenu from "../../components/StudentNavMenu";
import { Ionicons } from "@expo/vector-icons";

export default function StudentHomeScreen() {
  const theme = useTheme();
  const router = useRouter();
  const [menuVisible, setMenuVisible] = useState(false);

  let bg = require("../../assets/app-bg-white.png");
  if (theme.current == "dark") {
    bg = require("../../assets/app-bg-dark.png");
  }

  return (
    <View style={styles.container}>
      <Image source={bg} style={{ width: "100%", height: "100%" }} />

      {/* Hamburger Menu Button - top left */}
      <TouchableOpacity
        style={styles.menuButton}
        onPress={() => setMenuVisible(true)}
      >
        <Ionicons name="menu" size={32} color="#333" />
      </TouchableOpacity>

      <View
        style={{
          position: "absolute",
          flex: 1,
          flexDirection: "column",
          width: "100%",
          top: 80,
        }}
      >
        {/* Logo */}
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
          <Image
            source={require("../../assets/spl-icon.png")}
            style={{ width: 120, height: 200, objectFit: "contain" }}
          />
        </View>

        <View style={{ marginTop: 60 }} />

        {/* First Row */}
        <View
          style={{
            flex: 1,
            flexDirection: "row",
            justifyContent: "space-between",
          }}
        >
          <ImageButton
            text="Attendance"
            icon={require("../../assets/Attendance.png")}
            onPress={() => router.push("/students/attendance")}
          />
          <ImageButton
            text="Homework"
            icon={require("../../assets/Homework.png")}
            onPress={() => router.push("/students/homework")}
          />
          <ImageButton
            text="Result"
            icon={require("../../assets/Exam.png")}
            onPress={() => router.push("/students/result")}
          />
        </View>

        {/* Second Row */}
        <View
          style={{
            flex: 1,
            flexDirection: "row",
            justifyContent: "space-between",
            marginTop: 28,
          }}
        >
          <ImageButton
            text="Exam Routine"
            icon={require("../../assets/Exam.png")}
            onPress={() => router.push("/students/exam-routine")}
          />
          <ImageButton
            text="Solution"
            icon={require("../../assets/Idea Sharing.png")}
            onPress={() => router.push("/students/solution")}
          />
          <ImageButton
            text="Quiz"
            icon={require("../../assets/Questions.png")}
            onPress={() => router.push("/students/quiz")}
          />
        </View>
      </View>

      {/* Slide-in Nav Menu */}
      <StudentNavMenu
        visible={menuVisible}
        onClose={() => setMenuVisible(false)}
      />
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
    backgroundColor: "rgba(255,255,255,0.7)",
    borderRadius: 8,
  },
});