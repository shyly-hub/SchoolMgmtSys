import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import React from "react";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

export default function StudentResultScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0C46C4" />

      {/* Header - no menu icon */}
      <View style={styles.header}>
        <View style={styles.headerTitleContainer}>
          <Ionicons name="document-text" size={20} color="#FFFFFF" style={{ marginRight: 8 }} />
          <Text style={styles.headerTitle}>RESULT</Text>
        </View>
      </View>

      <ScrollView style={styles.scrollContainer}>
        {/* First Terminal Card */}
        <View style={styles.termCard}>
          <View style={styles.termHeader}>
            <Text style={styles.termTitle}>First Terminal</Text>
          </View>
          <View style={styles.termContent}>
            <View style={styles.placeholder} />
            <TouchableOpacity
              style={styles.viewButton}
              onPress={() => router.push("/students/first-term-result")}
            >
              <Text style={styles.viewButtonText}>VIEW</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Second Terminal Card */}
        <View style={styles.termCard}>
          <View style={styles.termHeader}>
            <Text style={styles.termTitle}>Second Terminal</Text>
          </View>
          <View style={styles.termContent}>
            <View style={styles.placeholder} />
            <TouchableOpacity
              style={styles.viewButton}
              onPress={() => router.push("/students/second-term-result")}
            >
              <Text style={styles.viewButtonText}>VIEW</Text>
            </TouchableOpacity>
          </View>
        </View>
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
    backgroundColor: "#0C46C4",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  headerTitleContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#FFFFFF",
    letterSpacing: 2,
  },
  scrollContainer: {
    flex: 1,
    padding: 16,
  },
  termCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    marginBottom: 16,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  termHeader: {
    backgroundColor: "#0C46C4",
    padding: 16,
  },
  termTitle: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },
  termContent: {
    padding: 16,
  },
  placeholder: {
    backgroundColor: "#E0E0E0",
    height: 120,
    borderRadius: 8,
    marginBottom: 16,
  },
  viewButton: {
    alignSelf: "flex-end",
    paddingVertical: 8,
    paddingHorizontal: 20,
  },
  viewButtonText: {
    color: "#0C46C4",
    fontSize: 14,
    fontWeight: "600",
  },
});