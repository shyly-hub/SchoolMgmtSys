import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  ScrollView,
  Alert,
} from "react-native";
import React from "react";
import { Ionicons } from "@expo/vector-icons";

export default function StudentSolutionScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0C46C4" />

      {/* Header - no menu icon */}
      <View style={styles.header}>
        <View style={styles.headerTitleContainer}>
          <Ionicons name="bulb" size={20} color="#FFFFFF" style={{ marginRight: 8 }} />
          <Text style={styles.headerTitle}>SOLUTIONS</Text>
        </View>
      </View>

      <ScrollView style={styles.scrollContainer}>
        <View style={styles.solutionCard}>
          <Text style={styles.questionTitle}>Question #1</Text>
          <Text style={styles.questionText}>
            The standard Lorem Ipsum passage.{"\n\n"}
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </Text>

          <Text style={styles.solutionLabel}>Solution:</Text>

          <View style={styles.solutionPlaceholder}>
            <Ionicons name="document-text-outline" size={48} color="#999" />
            <Text style={styles.placeholderText}>Solution will be displayed here</Text>
          </View>

          <TouchableOpacity
            style={styles.downloadButton}
            onPress={() => Alert.alert("Info", "No file available to download yet.")}
          >
            <Ionicons name="download-outline" size={20} color="#FFFFFF" style={{ marginRight: 8 }} />
            <Text style={styles.downloadButtonText}>Download Solution</Text>
          </TouchableOpacity>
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
    fontSize: 18,
    fontWeight: "700",
    color: "#FFFFFF",
    letterSpacing: 1,
  },
  scrollContainer: {
    flex: 1,
    padding: 16,
  },
  solutionCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  questionTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#333",
    marginBottom: 12,
  },
  questionText: {
    fontSize: 13,
    color: "#666",
    lineHeight: 20,
    marginBottom: 24,
  },
  solutionLabel: {
    fontSize: 15,
    fontWeight: "600",
    color: "#0C46C4",
    marginBottom: 16,
  },
  solutionPlaceholder: {
    backgroundColor: "#F5F5F5",
    borderRadius: 8,
    padding: 60,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 24,
    borderWidth: 1,
    borderColor: "#E0E0E0",
  },
  placeholderText: {
    fontSize: 14,
    color: "#999",
    marginTop: 12,
    textAlign: "center",
  },
  downloadButton: {
    backgroundColor: "#0C46C4",
    borderRadius: 8,
    paddingVertical: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  downloadButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
});