import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
  StatusBar,
  TextInput,
} from 'react-native';
import { Stack } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ResultScreen() {
  const [inputs, setInputs] = useState({
    terminal1: '',
    terminal2: '',
  });

  const data = [
    { id: '1', title: 'First Terminal', key: 'terminal1' },
    { id: '2', title: 'Second Terminal', key: 'terminal2' },
  ];

  const handleInputChange = (key, value) => {
    setInputs({ ...inputs, [key]: value });
  };

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      {/* Dark blue top border line like Figma */}
      <View style={styles.cardTopLine} />
      <View style={styles.cardBody}>
        <Text style={styles.cardTitle}>{item.title}</Text>

        <TextInput
          style={styles.inputArea}
          multiline={true}
          value={inputs[item.key]}
          onChangeText={(text) => handleInputChange(item.key, text)}
          underlineColorAndroid="transparent"
          textAlignVertical="top"
        />

        <TouchableOpacity style={styles.publishButton}>
          <Text style={styles.publishText}>PUBLISH</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom', 'left', 'right']}>
      <StatusBar barStyle="light-content" backgroundColor="#0056D2" />
      <Stack.Screen options={{ headerShown: false }} />

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.logoContainer}>
          <Image
            source={require("../../assets/Exam.png")}
            style={styles.headerIcon}
          />
        </View>
        <Text style={styles.headerTitle}>RESULT</Text>
      </View>

      <FlatList
        data={data}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F0F2F5',
  },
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
  headerIcon: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
    tintColor: '#FFFFFF',
  },
  headerTitle: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
    marginLeft: 15,
    letterSpacing: 1,
  },
  list: {
    padding: 16,
    gap: 16,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 8,
    overflow: 'hidden',
    // shadow
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
  },
  cardTopLine: {
    height: 6,
    backgroundColor: '#1A3C6D',
  },
  cardBody: {
    padding: 20,
  },
  cardTitle: {
    color: '#1A3C6D',
    fontWeight: 'bold',
    fontSize: 17,
    marginBottom: 14,
  },
  inputArea: {
    height: 90,
    backgroundColor: '#D9D9D9',
    borderRadius: 6,
    padding: 10,
    color: '#333',
    fontSize: 14,
    marginBottom: 12,
  },
  publishButton: {
    alignSelf: 'flex-end',
  },
  publishText: {
    color: '#0056D2',
    fontWeight: 'bold',
    fontSize: 15,
    letterSpacing: 0.5,
  },
});