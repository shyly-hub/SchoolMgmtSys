import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Modal,
  SafeAreaView,
} from "react-native";
import React, { useState } from "react";
import { useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Ionicons } from "@expo/vector-icons";

export default function StudentNavMenu({ visible, onClose }) {
  const router = useRouter();

  const handleLogout = async () => {
    await AsyncStorage.removeItem('loginedStudent');
    await AsyncStorage.removeItem('userRole');
    onClose();
    router.replace('/home');
  };

  const handleNavigation = (route) => {
    onClose();
    router.push(route);
  };

  const menuItems = [
    { 
      title: "Profile of School", 
      icon: "business", 
      route: "/students/school-profile" 
    },
    { 
      title: "Profile of publication", 
      icon: "book", 
      route: "/students/publication-profile" 
    },
    { 
      title: "Emergency contacts", 
      icon: "call", 
      route: "/students/emergency-contacts" 
    },
    { 
      title: "Settings", 
      icon: "settings", 
      route: "/students/settings" 
    },
    { 
      title: "Logout", 
      icon: "log-out", 
      onPress: handleLogout 
    },
  ];

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={onClose}
    >
      <TouchableOpacity 
        style={styles.overlay} 
        activeOpacity={1} 
        onPress={onClose}
      >
        <TouchableOpacity 
          style={styles.menuContainer} 
          activeOpacity={1}
        >
          <SafeAreaView style={styles.menuContent}>
            {/* Menu Items */}
            {menuItems.map((item, index) => (
              <TouchableOpacity
                key={index}
                style={styles.menuItem}
                onPress={() => item.onPress ? item.onPress() : handleNavigation(item.route)}
              >
                <Ionicons name={item.icon} size={24} color="#FFFFFF" />
                <Text style={styles.menuText}>{item.title}</Text>
              </TouchableOpacity>
            ))}
          </SafeAreaView>
        </TouchableOpacity>
      </TouchableOpacity>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-start',
  },
  menuContainer: {
    width: 280,
    height: '100%',
    backgroundColor: '#0C46C4',
  },
  menuContent: {
    flex: 1,
    paddingTop: 60,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  menuText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '500',
    marginLeft: 16,
  },
});