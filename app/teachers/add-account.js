import React, { useState } from "react";
import {
  Alert,
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  KeyboardAvoidingView,
  ScrollView,
  Platform,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import { useRouter } from "expo-router";

export default function AddAccountScreen() {
  const router = useRouter();
  const [photo, setPhoto] = useState(null);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    class: "",
    section: "",
    rollNo: "",
    confirmEmail: "",
  });

  const handleInputChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleAddPhoto = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Alert.alert("Permission required", "Please allow photo access.");
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });
    if (!result.canceled) setPhoto(result.assets[0].uri);
  };

  const handleAddToContact = () => {
    if (!formData.fullName) {
      Alert.alert("Error", "Please enter a name.");
      return;
    }
    Alert.alert("Success", "Contact added successfully!", [
      { text: "OK", onPress: () => router.back() },
    ]);
  };

  return (
    <View style={styles.container}>
      {/* Always light background for teacher */}
      <Image
        source={require("../../assets/app-bg-white.png")}
        style={styles.bgImage}
      />

      {/* Header with Photo */}
      <View style={styles.headerSection}>
        <TouchableOpacity onPress={handleAddPhoto} activeOpacity={0.8}>
          <View style={styles.photoCircle}>
            {photo ? (
              <Image source={{ uri: photo }} style={styles.photoImage} resizeMode="cover" />
            ) : (
              <View style={styles.placeholderContent}>
                <Text style={styles.plusIcon}>+</Text>
                <Text style={styles.addPhotoText}>Add Photo</Text>
              </View>
            )}
          </View>
        </TouchableOpacity>
      </View>

      {/* Form */}
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.formContainer}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {[
            { label: "Full Name", key: "fullName", type: "default" },
            { label: "Email", key: "email", type: "email-address" },
            { label: "Class", key: "class", type: "default" },
            { label: "Section", key: "section", type: "default" },
            { label: "Roll No.", key: "rollNo", type: "numeric" },
            { label: "Confirm Email", key: "confirmEmail", type: "email-address" },
          ].map((field) => (
            <View key={field.key} style={styles.inputGroup}>
              <Text style={styles.label}>{field.label}</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter Something..."
                placeholderTextColor="#A0A0A0"
                keyboardType={field.type}
                autoCapitalize="none"
                value={formData[field.key]}
                onChangeText={(t) => handleInputChange(field.key, t)}
              />
            </View>
          ))}

          <TouchableOpacity
            style={styles.submitButton}
            onPress={handleAddToContact}
            activeOpacity={0.8}
          >
            <Text style={styles.submitButtonText}>Add to contact</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  bgImage: { position: "absolute", width: "100%", height: "100%" },
  headerSection: {
    height: "38%",
    alignItems: "center",
    justifyContent: "center",
    paddingTop: Platform.OS === "ios" ? 40 : 20,
  },
  photoCircle: {
    width: 210,
    height: 210,
    borderRadius: 105,
    borderWidth: 3,
    borderColor: "#26C6A4",
    backgroundColor: "#FFFFFF",
    overflow: "hidden",
    alignItems: "center",
    justifyContent: "center",
  },
  photoImage: { width: 210, height: 210, borderRadius: 105 },
  placeholderContent: { alignItems: "center", justifyContent: "center" },
  plusIcon: { fontSize: 64, fontWeight: "300", color: "#26C6A4", lineHeight: 64 },
  addPhotoText: { marginTop: 4, fontSize: 16, fontWeight: "600", color: "#4A5568" },
  formContainer: { flex: 1 },
  scrollContent: { paddingHorizontal: 26, paddingTop: 20, paddingBottom: 40 },
  inputGroup: { marginBottom: 16 },
  label: { fontSize: 14, fontWeight: "bold", marginBottom: 8, color: "#000000" },
  input: {
    borderWidth: 1,
    padding: 14,
    borderRadius: 12,
    fontSize: 15,
    backgroundColor: "#fff",
    color: "#000000",
    borderColor: "#E0E0E0",
  },
  submitButton: {
    backgroundColor: "#007AFF",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 10,
  },
  submitButtonText: { color: "#FFFFFF", fontWeight: "bold", fontSize: 16 },
});