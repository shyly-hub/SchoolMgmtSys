import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  Alert,
  ActivityIndicator,
  KeyboardAvoidingView,
  ScrollView,
  Platform,
  Keyboard,
} from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import * as DocumentPicker from 'expo-document-picker';
import AsyncStorage from '@react-native-async-storage/async-storage';

const SolutionsForm = () => {
  const [details, setDetails] = useState('');
  const [uploadedFile, setUploadedFile] = useState(null);
  const [isSending, setIsSending] = useState(false);
  const router = useRouter();

  const handleUploadFile = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: '*/*',
        copyToCacheDirectory: true,
      });

      if (!result.canceled) {
        const file = result.assets[0];
        setUploadedFile(file);
        Alert.alert('File Selected', file.name);
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to pick a file.');
      console.error(error);
    }
  };

  const handleSend = async () => {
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
        fileName: uploadedFile?.name || null,
        fileUri: uploadedFile?.uri || null,
        submittedAt: new Date().toISOString(),
      };

      const existing = await AsyncStorage.getItem('solutions');
      const allSubmissions = existing ? JSON.parse(existing) : [];
      allSubmissions.push(newSubmission);
      await AsyncStorage.setItem('solutions', JSON.stringify(allSubmissions));

      Alert.alert('Success', 'Your solution has been saved!', [
        { text: 'OK', onPress: () => router.back() },
      ]);

      setDetails('');
      setUploadedFile(null);

    } catch (error) {
      console.error('Save error:', error);
      Alert.alert('Error', 'Failed to save. Please try again.');
    } finally {
      setIsSending(false);
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>

      {/* Header */}
      <View style={styles.header}>
        <Image
          source={require("../../assets/Idea Sharing.png")}
          style={styles.headerIcon}
          resizeMode="contain"
        />
        <Text style={styles.headerText}>SOLUTIONS</Text>
      </View>

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={0}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          <Text style={styles.questionTitle}>Question #1</Text>

          <Text style={styles.label}>Enter Details</Text>

          <TextInput
            style={styles.textInput}
            value={details}
            onChangeText={setDetails}
            multiline
            placeholder=""
            textAlignVertical="top"
            blurOnSubmit={true}
            onSubmitEditing={Keyboard.dismiss}
          />

          <TouchableOpacity style={styles.uploadButton} onPress={handleUploadFile}>
            <Text style={styles.uploadButtonText}>Upload File</Text>
          </TouchableOpacity>

          {uploadedFile && (
            <Text style={styles.fileName}>📎 {uploadedFile.name}</Text>
          )}

          <TouchableOpacity
            style={[styles.sendButton, isSending && styles.sendButtonDisabled]}
            onPress={handleSend}
            disabled={isSending}
          >
            {isSending ? (
              <ActivityIndicator color="#ffffff" />
            ) : (
              <Text style={styles.sendButtonText}>Send</Text>
            )}
          </TouchableOpacity>

        </ScrollView>
      </KeyboardAvoidingView>

    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  header: {
    backgroundColor: '#0d47a1',
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 20,
    paddingHorizontal: 20,
    gap: 12,
  },
  headerIcon: {
    width: 26,
    height: 26,
    tintColor: '#ffffff',
  },
  headerText: {
    color: '#ffffff',
    fontSize: 24,
    fontWeight: '600',
    letterSpacing: 1,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  questionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#000000',
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    color: '#666666',
    marginBottom: 8,
  },
  textInput: {
    height: 200,
    borderWidth: 1,
    borderColor: '#90caf9',
    borderRadius: 4,
    padding: 12,
    fontSize: 15,
    backgroundColor: '#ffffff',
    marginBottom: 16,
    textAlignVertical: 'top',
  },
  uploadButton: {
    backgroundColor: '#1976d2',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 4,
    alignSelf: 'flex-start',
  },
  uploadButtonText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '600',
  },
  fileName: {
    marginTop: 10,
    fontSize: 13,
    color: '#1976d2',
  },
  sendButton: {
    backgroundColor: '#1565c0',
    paddingVertical: 16,
    borderRadius: 50,
    alignItems: 'center',
    marginTop: 32,
  },
  sendButtonDisabled: {
    backgroundColor: '#90caf9',
  },
  sendButtonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '600',
  },
});

export default SolutionsForm;