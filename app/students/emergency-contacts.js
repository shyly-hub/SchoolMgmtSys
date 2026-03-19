import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  StatusBar,
  ScrollView,
  TouchableOpacity,
  Linking,
  Alert,
} from "react-native";
import React from "react";
import { Ionicons } from "@expo/vector-icons";
import { Stack } from "expo-router";
import { useTheme } from "../../themes/use-theme";

export default function EmergencyContactsScreen() {
  const theme = useTheme();
  const isDark = theme.current === "dark";

  const contacts = [
    { id: "1", name: "School Office", role: "Main Office", phone: "+977-01-4567890", icon: "business", color: "#0C46C4" },
    { id: "2", name: "Principal", role: "Mr. Rajesh Sharma", phone: "+977-9841234567", icon: "person", color: "#2E7D32" },
    { id: "3", name: "Vice Principal", role: "Mrs. Sunita Thapa", phone: "+977-9857654321", icon: "person", color: "#1565C0" },
    { id: "4", name: "School Nurse", role: "Medical Room", phone: "+977-9812345678", icon: "medkit", color: "#C62828" },
    { id: "5", name: "Security", role: "School Security", phone: "+977-9823456789", icon: "shield-checkmark", color: "#E65100" },
    { id: "6", name: "Ambulance", role: "Emergency Medical", phone: "102", icon: "car", color: "#C62828" },
    { id: "7", name: "Police", role: "Local Police Station", phone: "100", icon: "shield", color: "#1A237E" },
    { id: "8", name: "Fire Brigade", role: "Emergency Fire", phone: "101", icon: "flame", color: "#BF360C" },
  ];

  const handleCall = (phone, name) => {
    Alert.alert(`Call ${name}`, `Do you want to call ${phone}?`, [
      { text: "Cancel", style: "cancel" },
      { text: "Call", onPress: () => Linking.openURL(`tel:${phone}`) },
    ]);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: isDark ? "#121212" : "#F5F5F5" }]}>
      <StatusBar barStyle="light-content" backgroundColor="#0C46C4" />
      <Stack.Screen options={{ headerShown: false }} />

      <View style={styles.header}>
        <View style={styles.headerTitleContainer}>
          <Ionicons name="call" size={20} color="#FFFFFF" style={{ marginRight: 8 }} />
          <Text style={styles.headerTitle}>EMERGENCY CONTACTS</Text>
        </View>
      </View>

      <ScrollView style={styles.scrollContainer}>
        <View style={[styles.banner, { backgroundColor: isDark ? "#2A2200" : "#FFF8E1", borderBottomColor: isDark ? "#554400" : "#FFE082" }]}>
          <Ionicons name="warning" size={24} color="#FF6F00" />
          <Text style={[styles.bannerText, { color: isDark ? "#FFA000" : "#E65100" }]}>
            Tap any contact to call them directly
          </Text>
        </View>

        <View style={styles.section}>
          {contacts.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={[styles.contactCard, { backgroundColor: isDark ? "#1E1E1E" : "#FFFFFF" }]}
              onPress={() => handleCall(item.phone, item.name)}
            >
              <View style={[styles.iconBox, { backgroundColor: item.color + "20" }]}>
                <Ionicons name={item.icon} size={24} color={item.color} />
              </View>
              <View style={styles.contactInfo}>
                <Text style={[styles.contactName, { color: isDark ? "#FFFFFF" : "#333" }]}>{item.name}</Text>
                <Text style={[styles.contactRole, { color: isDark ? "#777" : "#999" }]}>{item.role}</Text>
                <Text style={styles.contactPhone}>{item.phone}</Text>
              </View>
              <View style={[styles.callButton, { backgroundColor: item.color }]}>
                <Ionicons name="call" size={18} color="#FFFFFF" />
              </View>
            </TouchableOpacity>
          ))}
        </View>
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
  headerTitle: { fontSize: 16, fontWeight: "700", color: "#FFFFFF", letterSpacing: 1 },
  scrollContainer: { flex: 1 },
  banner: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    gap: 10,
    borderBottomWidth: 1,
  },
  bannerText: { fontSize: 14, fontWeight: "500", flex: 1 },
  section: { padding: 16 },
  contactCard: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 3,
    elevation: 2,
  },
  iconBox: { width: 48, height: 48, borderRadius: 10, alignItems: "center", justifyContent: "center" },
  contactInfo: { flex: 1 },
  contactName: { fontSize: 15, fontWeight: "700", marginBottom: 2 },
  contactRole: { fontSize: 12, marginBottom: 2 },
  contactPhone: { fontSize: 13, color: "#0C46C4", fontWeight: "600" },
  callButton: { width: 40, height: 40, borderRadius: 20, alignItems: "center", justifyContent: "center" },
});