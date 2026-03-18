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

export default function SecondTermResultScreen() {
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

      {/* Term Info Bar */}
      <View style={styles.termInfoBar}>
        <Text style={styles.termInfoText}>Term: Second</Text>
        <Text style={styles.termInfoText}>Date: 12/12/21</Text>
      </View>

      <ScrollView style={styles.scrollContainer}>
        {/* Description */}
        <View style={styles.descriptionCard}>
          <Text style={styles.descriptionTitle}>Description</Text>
          <Text style={styles.descriptionText}>
            The standard Lorem Ipsum passage.{"\n"}
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua?"
          </Text>
        </View>

        {/* Result Placeholder */}
        <View style={styles.resultImageCard}>
          <View style={styles.resultPlaceholder} />
        </View>

        {/* Download Button */}
        <TouchableOpacity
          style={styles.downloadButton}
          onPress={() => Alert.alert("Info", "No file available to download yet.")}
        >
          <Text style={styles.downloadButtonText}>Download your result</Text>
        </TouchableOpacity>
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
  termInfoBar: {
    backgroundColor: "#0C46C4",
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  termInfoText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "500",
  },
  scrollContainer: {
    flex: 1,
    padding: 16,
  },
  descriptionCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  descriptionTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#333",
    marginBottom: 12,
  },
  descriptionText: {
    fontSize: 13,
    color: "#666",
    lineHeight: 20,
  },
  resultImageCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  resultPlaceholder: {
    backgroundColor: "#E0E0E0",
    height: 200,
    borderRadius: 8,
  },
  downloadButton: {
    backgroundColor: "#0C46C4",
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: "center",
    marginBottom: 20,
  },
  downloadButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
});