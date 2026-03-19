import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
  StatusBar,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { Stack } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as DocumentPicker from 'expo-document-picker';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function ResultScreen() {
  const [publishing, setPublishing] = useState({ terminal1: false, terminal2: false });
  const [published, setPublished] = useState({ terminal1: null, terminal2: null });

  const data = [
    { id: '1', title: 'First Terminal', key: 'terminal1' },
    { id: '2', title: 'Second Terminal', key: 'terminal2' },
  ];

  const handlePublish = async (key, title) => {
    try {
      // Open file picker — any file type (PDF, Word, image, etc.)
      const result = await DocumentPicker.getDocumentAsync({
        type: '*/*',
        copyToCacheDirectory: true,
      });

      if (result.canceled) return;

      const file = result.assets[0];
      setPublishing((prev) => ({ ...prev, [key]: true }));

      // Save to AsyncStorage — students read from result_terminal1 / result_terminal2
      const resultData = {
        title,
        fileName: file.name,
        fileUri: file.uri,
        mimeType: file.mimeType || 'application/octet-stream',
        publishedAt: new Date().toISOString(),
      };

      await AsyncStorage.setItem(`result_${key}`, JSON.stringify(resultData));
      setPublished((prev) => ({ ...prev, [key]: { name: file.name } }));

      Alert.alert('Published! ✅', `"${file.name}" is now visible to students.`);
    } catch (error) {
      console.error('Publish error:', error);
      Alert.alert('Error', 'Failed to publish. Please try again.');
    } finally {
      setPublishing((prev) => ({ ...prev, [key]: false }));
    }
  };

  const handleUnpublish = (key) => {
    Alert.alert('Unpublish', 'Remove this result from students?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Unpublish',
        style: 'destructive',
        onPress: async () => {
          await AsyncStorage.removeItem(`result_${key}`);
          setPublished((prev) => ({ ...prev, [key]: null }));
          Alert.alert('Unpublished', 'Result removed from students.');
        },
      },
    ]);
  };

  const renderItem = ({ item }) => {
    const isPublishing = publishing[item.key];
    const publishedFile = published[item.key];

    return (
      <View style={styles.card}>
        <View style={styles.cardTopLine} />
        <View style={styles.cardBody}>
          <Text style={styles.cardTitle}>{item.title}</Text>

          {/* Preview area */}
          <View style={styles.previewArea}>
            {publishedFile ? (
              <View style={styles.filePreview}>
                <Text style={styles.fileIcon}>📄</Text>
                <Text style={styles.fileName} numberOfLines={2}>
                  {publishedFile.name}
                </Text>
              </View>
            ) : (
              <Text style={styles.placeholderText}>No file published yet</Text>
            )}
          </View>

          {/* Buttons */}
          <View style={styles.buttonRow}>
            {publishedFile && (
              <TouchableOpacity onPress={() => handleUnpublish(item.key)}>
                <Text style={styles.unpublishText}>UNPUBLISH</Text>
              </TouchableOpacity>
            )}
            <TouchableOpacity
              onPress={() => handlePublish(item.key, item.title)}
              disabled={isPublishing}
              style={styles.publishButton}
            >
              {isPublishing ? (
                <ActivityIndicator size="small" color="#0056D2" />
              ) : (
                <Text style={styles.publishText}>
                  {publishedFile ? 'REPLACE' : 'PUBLISH'}
                </Text>
              )}
            </TouchableOpacity>
          </View>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom', 'left', 'right']}>
      <StatusBar barStyle="light-content" backgroundColor="#0056D2" />
      <Stack.Screen options={{ headerShown: false }} />

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.logoContainer}>
          <Image source={require("../../assets/Exam.png")} style={styles.headerIcon} />
        </View>
        <Text style={styles.headerTitle}>RESULT</Text>
      </View>

      <FlatList
        data={data}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F0F2F5' },
  header: {
    backgroundColor: '#0056D2',
    height: 70,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  logoContainer: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    padding: 6,
    borderRadius: 6,
    width: 38,
    height: 38,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerIcon: { width: 24, height: 24, resizeMode: 'contain', tintColor: '#FFFFFF' },
  headerTitle: { color: '#fff', fontSize: 20, fontWeight: 'bold', marginLeft: 15, letterSpacing: 1 },
  list: { padding: 16, gap: 16 },
  card: {
    backgroundColor: '#fff',
    borderRadius: 8,
    overflow: 'hidden',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
  },
  cardTopLine: { height: 6, backgroundColor: '#1A3C6D' },
  cardBody: { padding: 20 },
  cardTitle: { color: '#1A3C6D', fontWeight: 'bold', fontSize: 17, marginBottom: 14 },
  previewArea: {
    height: 90,
    backgroundColor: '#D9D9D9',
    borderRadius: 6,
    padding: 12,
    marginBottom: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  filePreview: { alignItems: 'center', gap: 6 },
  fileIcon: { fontSize: 28 },
  fileName: { fontSize: 13, color: '#333', textAlign: 'center', fontWeight: '500' },
  placeholderText: { fontSize: 13, color: '#999' },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    gap: 20,
  },
  publishButton: { minWidth: 40, alignItems: 'center' },
  publishText: { color: '#0056D2', fontWeight: 'bold', fontSize: 15, letterSpacing: 0.5 },
  unpublishText: { color: '#FF3B30', fontWeight: 'bold', fontSize: 13, letterSpacing: 0.5 },
});