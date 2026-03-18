import { Image, StyleSheet, Text, View } from "react-native";
import React from "react";
import { useTheme } from "../../themes/use-theme";
import { useRouter } from "expo-router";
import MyButton from "../../components/my-button";
import ImageButton from "../../components/image-button";

export default function TeacherHomeScreen() {
  const theme = useTheme();
  const router = useRouter();
  let bg = require("../../assets/app-bg-white.png");
  if (theme.current == "dark") {
    bg = require("../../assets/app-bg-dark.png");
  }
  return (
    <View style={styles.container}>
      <Image source={bg} style={{ width: "100%", height: "100%" }} />
      <View
        style={{
          position: "absolute",
          flex: 1,
          flexDirection: "column",
          width: "100%",
          top: 80,
        }}
      >
        <View
          style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
        >
          <Image
            source={require("../../assets/spl-icon.png")}
            style={{ width: 120, height: 200, objectFit: "contain" }}
          />
        </View>
        <View style={{ marginTop: 60 }}></View>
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
            onPress={() => router.push('/teachers/attendance')}
          />
          <ImageButton
            text="Homework"
            icon={require("../../assets/Homework.png")}
            onPress={() => router.push('/teachers/homework')}
          />
          <ImageButton
            text="Result"
            icon={require("../../assets/Exam.png")}
            onPress={() => router.push('/teachers/result')}
            
          />
        </View>
        <View
          style={{
            flex: 1,
            flexDirection: "row",
            justifyContent: "space-between",
            marginTop: 28
          }}
        >
          <ImageButton
            text="Exam Routine"
            icon={require("../../assets/Exam.png")}
            onPress={() => router.push('/teachers/add-marks')}
          />
          <ImageButton
            text="Solution"
            icon={require("../../assets/Idea Sharing.png")}
            onPress={() => router.push("/teachers/solution")}
          />
          <ImageButton
            text="Notice & Event"
            icon={require("../../assets/Questions.png")}
            onPress={() => router.push("/teachers/notice&event")}
          />
        </View>
        <View
          style={{
            flex: 1,
            flexDirection: "column",
            justifyContent: "flex-start",
            marginTop: 28,
            alignItems: 'flex-start',
            alignContent: 'flex-start',
            marginLeft: 18
          }}
        >
          <ImageButton
            text="Add User"
            icon={require("../../assets/Add User Male.png")}
            onPress={() => router.push("/teachers/add-account")}
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});