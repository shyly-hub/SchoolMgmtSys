import React from 'react';
import { StyleSheet, Text, View, Image, TextInput, FlatList, SafeAreaView } from 'react-native';
import { Stack } from 'expo-router';
import { useTheme } from '../../themes/use-theme';

const STUDENT_DATA = Array(11).fill({ name: "Prajesh Shakya" });

export default function AddMarksScreen() {
  const theme = useTheme();

  const renderStudentRow = ({ item }) => (
    <View style={styles.studentRow}>
      <Text style={styles.studentName}>{item.name}</Text>
      <TextInput
        style={styles.markInput}
        keyboardType="numeric"
        maxLength={3}
      />
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />

      {/* Header */}
      <View style={[styles.header, { backgroundColor: theme.amitBlue }]}>
        {/* Title row - icon + text centered */}
        <View style={styles.headerTitleRow}>
          <Image
            source={require('../../assets/Exam.png')}
            style={styles.headerIcon}
            resizeMode="contain"
          />
          <Text style={styles.headerTitle}>ADD MARKS</Text>
        </View>

        {/* Info row */}
        <View style={styles.infoBar}>
          <Text style={styles.infoText}>
            <Text style={styles.infoLabel}>Class : </Text>3 A
          </Text>
          <Text style={styles.infoText}>
            <Text style={styles.infoLabel}>Date: </Text>12/12/21
          </Text>
        </View>
      </View>

      {/* Table Header */}
      <View style={[styles.tableHeader, { backgroundColor: theme.amitBlue }]}>
        <Text style={styles.tableHeaderText}>Student Name</Text>
        <Text style={styles.tableHeaderText}>Marks</Text>
      </View>

      {/* Student List */}
      <FlatList
        data={STUDENT_DATA}
        renderItem={renderStudentRow}
        keyExtractor={(item, index) => index.toString()}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />

      {/* Bottom Bar */}
      <View style={[styles.bottomBar, { backgroundColor: theme.amitBlue }]}>
        <Text style={styles.bottomBarText}>Subject</Text>
        <Text style={styles.bottomBarText}>Class</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: {
    paddingTop: 10,
    paddingBottom: 12,
    paddingHorizontal: 16,
  },
  headerTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  headerIcon: {
    width: 26,
    height: 26,
    tintColor: 'white',
    marginRight: 10,
  },
  headerTitle: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  infoBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  infoLabel: {
    fontWeight: 'bold',
    color: 'white',
    fontSize: 13,
  },
  infoText: {
    color: 'white',
    fontSize: 13,
  },
  tableHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 6,
    paddingHorizontal: 16,
  },
  tableHeaderText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  listContent: { paddingBottom: 54 },
  studentRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  studentName: { fontSize: 13, color: '#333' },
  markInput: {
    width: 45,
    height: 22,
    borderWidth: 1,
    borderColor: '#28C2A0',
    borderRadius: 3,
    textAlign: 'center',
    fontSize: 12,
    paddingVertical: 0,
    backgroundColor: '#fff',
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    height: 50,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  bottomBarText: { color: 'white', fontWeight: 'bold', fontSize: 15 },
});