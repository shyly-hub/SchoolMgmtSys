import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  StatusBar,
  ScrollView,
  TouchableOpacity,
  Switch,
  Alert,
} from "react-native";
import React, { useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { Stack } from "expo-router";
import { useTheme } from "../../themes/use-theme";


export default function SettingsScreen() {
  const router = useRouter();
  const theme = useTheme();
  const isDark = theme.current === "dark";

  const [notifications, setNotifications] = useState(true);
  // const [soundEnabled, setSoundEnabled] = useState(true);

  const handleClearData = () => {
    Alert.alert(
      "Clear App Data",
      "This will clear all locally stored data. Are you sure?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Clear",
          style: "destructive",
          onPress: async () => {
            await AsyncStorage.clear();
            Alert.alert("Done", "All local data has been cleared.");
          },
        },
      ]
    );
  };

  const handleLogout = async () => {
    Alert.alert("Logout", "Are you sure you want to logout?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Logout",
        style: "destructive",
        onPress: async () => {
          await AsyncStorage.removeItem("loginedStudent");
          await AsyncStorage.removeItem("userRole");
          router.replace("/home");
        },
      },
    ]);
  };

  // Dynamic colors based on theme
  const bg = isDark ? "#1A1A1A" : "#F5F5F5";
  const cardBg = isDark ? "#2A2A2A" : "#FFFFFF";
  const textColor = isDark ? "#FFFFFF" : "#333";
  const subTextColor = isDark ? "#AAAAAA" : "#999";
  const dividerColor = isDark ? "#333333" : "#F5F5F5";

  const SettingRow = ({ icon, label, value, onValueChange, color = "#0C46C4" }) => (
    <View style={[styles.settingRow, { backgroundColor: cardBg }]}>
      <View style={[styles.settingIcon, { backgroundColor: color + "20" }]}>
        <Ionicons name={icon} size={20} color={color} />
      </View>
      <Text style={[styles.settingLabel, { color: textColor }]}>{label}</Text>
      <Switch
        value={value}
        onValueChange={onValueChange}
        trackColor={{ false: "#E0E0E0", true: "#0C46C4" }}
        thumbColor="#FFFFFF"
      />
    </View>
  );

  const ActionRow = ({ icon, label, onPress, color = "#0C46C4", danger = false }) => (
    <TouchableOpacity
      style={[styles.actionRow, { backgroundColor: cardBg }]}
      onPress={onPress}
    >
      <View style={[styles.settingIcon, { backgroundColor: (danger ? "#F44336" : color) + "20" }]}>
        <Ionicons name={icon} size={20} color={danger ? "#F44336" : color} />
      </View>
      <Text style={[styles.settingLabel, { color: danger ? "#F44336" : textColor }]}>
        {label}
      </Text>
      <Ionicons name="chevron-forward" size={18} color={subTextColor} />
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: bg }]}>
      <Stack.Screen options={{ headerShown: false }} />
      <StatusBar
        barStyle={isDark ? "light-content" : "light-content"}
        backgroundColor="#0C46C4"
      />

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerTitleContainer}>
          <Ionicons name="settings" size={20} color="#FFFFFF" style={{ marginRight: 8 }} />
          <Text style={styles.headerTitle}>SETTINGS</Text>
        </View>
      </View>

      <ScrollView style={styles.scrollContainer}>

        {/* Appearance */}
        <Text style={[styles.sectionLabel, { color: subTextColor }]}>APPEARANCE</Text>
        <View style={[styles.card, { backgroundColor: cardBg }]}>
          {/* Dark Mode — connected to use-theme.js */}
          <View style={[styles.settingRow, { backgroundColor: cardBg }]}>
            <View style={[styles.settingIcon, { backgroundColor: "#5C6BC020" }]}>
              <Ionicons name="moon" size={20} color="#5C6BC0" />
            </View>
            <Text style={[styles.settingLabel, { color: textColor }]}>Dark Mode</Text>
            <Switch
              value={isDark}
              onValueChange={() => theme.toggleTheme()}  // ✅ calls use-theme toggleTheme
              trackColor={{ false: "#E0E0E0", true: "#0C46C4" }}
              thumbColor="#FFFFFF"
            />
          </View>
        </View>

        {/* Preferences */}
        <Text style={[styles.sectionLabel, { color: subTextColor }]}>PREFERENCES</Text>
        <View style={[styles.card, { backgroundColor: cardBg }]}>
          <SettingRow
            icon="notifications"
            label="Push Notifications"
            value={notifications}
            onValueChange={setNotifications}
          />
          <View style={[styles.divider, { backgroundColor: dividerColor }]} />
          {/* <SettingRow
            icon="volume-high"
            label="Sound Effects"
            value={soundEnabled}
            onValueChange={setSoundEnabled}
            color="#00897B"
          /> */}
        </View>

        {/* Account */}
        <Text style={[styles.sectionLabel, { color: subTextColor }]}>ACCOUNT</Text>
        <View style={[styles.card, { backgroundColor: cardBg }]}>
          <ActionRow
            icon="person-circle"
            label="Edit Profile"
            onPress={() => Alert.alert("Coming Soon", "Profile editing will be available soon.")}
          />
          <View style={[styles.divider, { backgroundColor: dividerColor }]} />
          <ActionRow
            icon="lock-closed"
            label="Change Password"
            onPress={() => Alert.alert("Coming Soon", "Password change will be available soon.")}
          />
        </View>

        {/* Data */}
        <Text style={[styles.sectionLabel, { color: subTextColor }]}>DATA</Text>
        <View style={[styles.card, { backgroundColor: cardBg }]}>
          <ActionRow
            icon="trash"
            label="Clear App Data"
            onPress={handleClearData}
            danger
          />
          <View style={[styles.divider, { backgroundColor: dividerColor }]} />
          <ActionRow
            icon="log-out"
            label="Logout"
            onPress={handleLogout}
            danger
          />
        </View>

        <Text style={[styles.versionText, { color: subTextColor }]}>
          School Management System v1.0.0
        </Text>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    backgroundColor: "#0C46C4",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  headerTitleContainer: { flexDirection: "row", alignItems: "center" },
  headerTitle: { fontSize: 18, fontWeight: "700", color: "#FFFFFF", letterSpacing: 1 },
  scrollContainer: { flex: 1 },
  sectionLabel: {
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 1,
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 8,
  },
  card: {
    borderRadius: 12,
    marginHorizontal: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 3,
    elevation: 2,
    overflow: "hidden",
  },
  settingRow: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    gap: 14,
  },
  actionRow: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    gap: 14,
  },
  settingIcon: {
    width: 38,
    height: 38,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  settingLabel: { flex: 1, fontSize: 15, fontWeight: "500" },
  divider: { height: 1, marginHorizontal: 16 },
  versionText: { textAlign: "center", fontSize: 12, paddingVertical: 32 },
});