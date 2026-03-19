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

const TeacherSolutionsForm = () => {
  const [questionTitle, setQuestionTitle] = useState('Question #1');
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
    }
  };

  const handleSend = async () => {
    if (!details.trim() && !uploadedFile) {
      Alert.alert('Validation', 'Please enter details or upload a file.');
      return;
    }

    setIsSending(true);
    Keyboard.dismiss();

    try {
      // Publish solution so students can see it
      const solution = {
        id: Date.now().toString(),
        questionTitle: questionTitle.trim(),
        details: details.trim(),
        fileName: uploadedFile?.name || null,
        fileUri: uploadedFile?.uri || null,
        mimeType: uploadedFile?.mimeType || null,
        publishedAt: new Date().toISOString(),
      };

      // Load existing solutions and add new one
      const existing = await AsyncStorage.getItem('published_solutions');
      const all = existing ? JSON.parse(existing) : [];
      all.unshift(solution); // newest first
      await AsyncStorage.setItem('published_solutions', JSON.stringify(all));

      Alert.alert('Published!', 'Solution is now visible to students.', [
        { text: 'OK', onPress: () => router.back() },
      ]);

      setDetails('');
      setUploadedFile(null);
    } catch (error) {
      console.error('Save error:', error);
      Alert.alert('Error', 'Failed to publish. Please try again.');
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
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          {/* Question title input */}
          <Text style={styles.label}>Question Title</Text>
          <TextInput
            style={styles.titleInput}
            value={questionTitle}
            onChangeText={setQuestionTitle}
            placeholder="e.g., Question #1"
          />

          <Text style={styles.label}>Answer / Solution Details</Text>
          <TextInput
            style={styles.textInput}
            value={details}
            onChangeText={setDetails}
            multiline
            placeholder="Type the solution here..."
            textAlignVertical="top"
            blurOnSubmit={true}
            onSubmitEditing={Keyboard.dismiss}
          />

          {/* Upload answer file */}
          <Text style={styles.label}>Attach Answer File (PDF, image, etc.)</Text>
          <TouchableOpacity style={styles.uploadButton} onPress={handleUploadFile}>
            <Text style={styles.uploadButtonText}>
              {uploadedFile ? 'Change File' : 'Upload File'}
            </Text>
          </TouchableOpacity>

          {uploadedFile ? (
            <View style={styles.fileContainer}>
              <Text style={styles.fileName}>📎 {uploadedFile.name}</Text>
              <TouchableOpacity onPress={() => setUploadedFile(null)}>
                <Text style={styles.removeFile}>✕</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <View style={styles.noFileBox}>
              <Text style={styles.noFileText}>No file attached yet</Text>
            </View>
          )}

          <TouchableOpacity
            style={[styles.sendButton, isSending && styles.sendButtonDisabled]}
            onPress={handleSend}
            disabled={isSending}
          >
            {isSending ? (
              <ActivityIndicator color="#ffffff" />
            ) : (
              <Text style={styles.sendButtonText}>Publish Solution</Text>
            )}
          </TouchableOpacity>

        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#ffffff' },
  header: {
    backgroundColor: '#0d47a1',
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 20,
    paddingHorizontal: 20,
    gap: 12,
  },
  headerIcon: { width: 26, height: 26, tintColor: '#ffffff' },
  headerText: { color: '#ffffff', fontSize: 24, fontWeight: '600', letterSpacing: 1 },
  scrollContent: { padding: 20, paddingBottom: 40 },
  label: { fontSize: 14, color: '#666666', marginBottom: 8, marginTop: 16, fontWeight: '500' },
  titleInput: {
    borderWidth: 1,
    borderColor: '#90caf9',
    borderRadius: 4,
    padding: 12,
    fontSize: 15,
    backgroundColor: '#ffffff',
  },
  textInput: {
    height: 160,
    borderWidth: 1,
    borderColor: '#90caf9',
    borderRadius: 4,
    padding: 12,
    fontSize: 15,
    backgroundColor: '#ffffff',
    textAlignVertical: 'top',
  },
  uploadButton: {
    backgroundColor: '#1976d2',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 4,
    alignSelf: 'flex-start',
    marginBottom: 12,
  },
  uploadButtonText: { color: '#ffffff', fontSize: 15, fontWeight: '600' },
  fileContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#F0F4FF',
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#C5D5FF',
    marginBottom: 8,
  },
  fileName: { fontSize: 13, color: '#1976d2', flex: 1 },
  removeFile: { color: '#FF3B30', fontSize: 16, fontWeight: '700', paddingHorizontal: 8 },
  noFileBox: {
    alignItems: 'center',
    backgroundColor: '#F8F8F8',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderStyle: 'dashed',
    padding: 16,
    marginBottom: 8,
  },
  noFileText: { fontSize: 13, color: '#CCC' },
  sendButton: {
    backgroundColor: '#1565c0',
    paddingVertical: 16,
    borderRadius: 50,
    alignItems: 'center',
    marginTop: 32,
  },
  sendButtonDisabled: { backgroundColor: '#90caf9' },
  sendButtonText: { color: '#ffffff', fontSize: 18, fontWeight: '600' },
});

export default TeacherSolutionsForm;