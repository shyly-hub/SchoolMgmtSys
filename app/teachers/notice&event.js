import {
  Image,
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Alert,
  KeyboardAvoidingView,
  Platform,
  Keyboard,
  ActivityIndicator,
} from "react-native";
import React, { useState } from "react";
import * as ImagePicker from "expo-image-picker";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function NoticeEventScreen() {
  const router = useRouter();
  const [details, setDetails] = useState("");
  const [image, setImage] = useState(null);
  const [isSending, setIsSending] = useState(false);

  const handleUploadImage = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      Alert.alert(
        "Permission required",
        "Please allow photo access to select an image."
      );
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],   // ✅ fixed: replaces deprecated MediaTypeOptions.Images
      allowsEditing: true,
      quality: 0.8,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
      Alert.alert("Success", "Image uploaded successfully!");
    }
  };

  const handleSend = async () => {   // ✅ fixed: was missing entirely
    if (!details.trim()) {
      Alert.alert('Validation', 'Please enter details before sending.');
      return;
    }

    setIsSending(true);
    Keyboard.dismiss();

    try {
      const newSubmission = {
        id: Date.now().toString(),
        details: details.trim(),
        imageUri: image || null,
        submittedAt: new Date().toISOString(),
      };

      const existing = await AsyncStorage.getItem('notices');
      const allSubmissions = existing ? JSON.parse(existing) : [];
      allSubmissions.push(newSubmission);
      await AsyncStorage.setItem('notices', JSON.stringify(allSubmissions));

      Alert.alert('Success', 'Your notice has been saved!', [
        { text: 'OK', onPress: () => router.back() },
      ]);

      setDetails('');
      setImage(null);

    } catch (error) {
      console.error('Save error:', error);
      Alert.alert('Error', 'Failed to save. Please try again.');
    } finally {
      setIsSending(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0C46C4" />

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerTitleContainer}>
          <Ionicons name="notifications" size={20} color="#FFFFFF" style={{ marginRight: 8 }} />
          <Text style={styles.headerTitle}>NOTICE AND EVENTS</Text>
        </View>
      </View>

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          style={styles.scrollContainer}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.contentCard}>
            <Text style={styles.label}>Enter Details</Text>
            <TextInput
              style={styles.detailsInput}
              placeholder=""
              placeholderTextColor="#999"
              value={details}
              onChangeText={setDetails}
              multiline
              blurOnSubmit={true}
              onSubmitEditing={Keyboard.dismiss}
              textAlignVertical="top"
            />

            <TouchableOpacity
              style={styles.uploadButton}
              onPress={handleUploadImage}
            >
              <Text style={styles.uploadButtonText}>Upload Image</Text>
            </TouchableOpacity>

            {image && (
              <View style={styles.fileContainer}>
                <View style={styles.fileInfo}>
                  <Ionicons name="document-attach" size={24} color="#666" />
                  <Text style={styles.fileName}>Image uploaded</Text>
                </View>
                <TouchableOpacity onPress={() => setImage(null)}>
                  <Ionicons name="close-circle" size={24} color="#FF0000" />
                </TouchableOpacity>
              </View>
            )}
          </View>
        </ScrollView>

        {/* Send Button at Bottom */}
        <View style={styles.bottomContainer}>
          <TouchableOpacity
            style={[styles.sendButton, isSending && styles.sendButtonDisabled]}
            onPress={handleSend}   // ✅ fixed: now connected
            disabled={isSending}
          >
            {isSending ? (
              <ActivityIndicator color="#ffffff" />
            ) : (
              <Text style={styles.sendButtonText}>Send</Text>
            )}
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>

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
  },
  contentCard: {
    backgroundColor: "#FFFFFF",
    padding: 24,
    margin: 16,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  label: {
    fontSize: 14,
    color: "#333",
    marginBottom: 8,
    fontWeight: "500",
  },
  detailsInput: {
    borderWidth: 1,
    borderColor: "#D0D0D0",
    borderRadius: 8,
    padding: 16,
    minHeight: 300,
    textAlignVertical: "top",
    marginBottom: 20,
    backgroundColor: "#FFFFFF",
    fontSize: 14,
  },
  uploadButton: {
    backgroundColor: "#0C46C4",
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 24,
    alignSelf: "flex-start",
  },
  uploadButtonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "600",
  },
  fileContainer: {
    marginTop: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#F5F5F5",
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#E0E0E0",
  },
  fileInfo: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  fileName: {
    fontSize: 14,
    color: "#666",
    fontWeight: "500",
  },
  bottomContainer: {
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 24,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: "#E0E0E0",
  },
  sendButton: {
    backgroundColor: "#0C46C4",
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: "center",
  },
  sendButtonDisabled: {
    backgroundColor: "#90caf9",
  },
  sendButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
});