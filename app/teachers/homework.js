import {
  Alert,
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  ScrollView,
  TextInput,
} from "react-native";
import React, { useState } from "react";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useAppContext } from "../AppContext";

export default function TeacherHomeworkUpload() {
  const router = useRouter();
  const { addHomework } = useAppContext();
  
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [classGrade, setClassGrade] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = () => {
    if (!title.trim() || !subject.trim() || !classGrade.trim()) {
      Alert.alert("Error", "Please fill in all required fields");
      return;
    }

    // Add homework to context
    addHomework({
      title,
      subject,
      class: classGrade,
      description,
    });

    Alert.alert("Success", "Homework uploaded successfully!");
    
    // Clear form
    setTitle("");
    setSubject("");
    setClassGrade("");
    setDescription("");
    
    router.back();
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0C46C4" />

      {/* Header */}
      <View style={styles.header}>
        {/* <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={28} color="#FFFFFF" />
        </TouchableOpacity> */}
        <View style={styles.headerTitleContainer}>
          <Ionicons name="business" size={20} color="#FFFFFF" style={{ marginRight: 8 }} />
          <Text style={styles.headerTitle}>UPLOAD HOMEWORK</Text>
        </View>
        <View style={{ width: 28 }} />
      </View>

      <View style={styles.mainContent}>
        <ScrollView style={styles.scrollContainer}>
          <View style={styles.contentCard}>
            <Text style={styles.label}>Homework Title *</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g., Chapter 5 Exercises"
              placeholderTextColor="#999"
              value={title}
              onChangeText={setTitle}
            />

            <Text style={styles.label}>Subject *</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g., Mathematics"
              placeholderTextColor="#999"
              value={subject}
              onChangeText={setSubject}
            />

            <Text style={styles.label}>Class *</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g., 9-B"
              placeholderTextColor="#999"
              value={classGrade}
              onChangeText={setClassGrade}
            />

            <Text style={styles.label}>Description</Text>
            <TextInput
              style={styles.textArea}
              placeholder="Enter homework details and instructions..."
              placeholderTextColor="#999"
              value={description}
              onChangeText={setDescription}
              multiline
            />
          </View>
        </ScrollView>

        {/* Submit Button */}
        <View style={styles.bottomContainer}>
          <TouchableOpacity 
            style={styles.submitButton}
            onPress={handleSubmit}
          >
            <Text style={styles.submitButtonText}>Upload Homework</Text>
          </TouchableOpacity>
        </View>
      </View>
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
    justifyContent: "space-between",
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
  mainContent: {
    flex: 1,
  },
  scrollContainer: {
    flex: 1,
  },
  contentCard: {
    backgroundColor: "#FFFFFF",
    padding: 24,
    margin: 16,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  label: {
    fontSize: 14,
    color: "#333",
    marginBottom: 8,
    marginTop: 16,
    fontWeight: "500",
  },
  input: {
    borderWidth: 1,
    borderColor: "#D0D0D0",
    borderRadius: 8,
    padding: 12,
    fontSize: 14,
    backgroundColor: "#FFFFFF",
  },
  textArea: {
    borderWidth: 1,
    borderColor: "#D0D0D0",
    borderRadius: 8,
    padding: 16,
    minHeight: 150,
    textAlignVertical: "top",
    fontSize: 14,
    backgroundColor: "#FFFFFF",
  },
  bottomContainer: {
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 24,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: "#E0E0E0",
  },
  submitButton: {
    backgroundColor: "#0C46C4",
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: "center",
  },
  submitButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
});