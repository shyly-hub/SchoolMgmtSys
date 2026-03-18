import {
  Alert,
  Image,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableHighlight,
  TouchableOpacity,
  View,
} from "react-native";
import React, { useState } from "react";
import { Entypo } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import AsyncStorage from '@react-native-async-storage/async-storage';
import MyButton from "../components/my-button";

export default function LoginScreen() {
  const [secure, setSecure] = useState(true);
  const [eye, setEye] = useState("eye");
  const [username, setUsername] = useState("");
  const [pwd, setPwd] = useState("");
  
  // Get the role from URL params (e.g., /login?role=teacher)
  const params = useLocalSearchParams();
  const role = params.role || 'teacher'; // default to teacher if no role specified

  const doLogin = async() => {
    // Validate credentials based on role
    if (role === 'teacher') {
      if(username.trim().toLowerCase() == 'teacher' && pwd=='123'){
        await AsyncStorage.setItem('loginedUser', username);
        await AsyncStorage.setItem('userRole', 'teacher');
        router.replace('/teachers');
      } else {
        Alert.alert("Login Failed", "Invalid teacher credentials");
      }
    } else if (role === 'student') {
      if(username.trim().toLowerCase() == 'student' && pwd=='123'){
        await AsyncStorage.setItem('loginedUser', username);
        await AsyncStorage.setItem('userRole', 'student');
        router.replace('/students');
      } else {
        Alert.alert("Login Failed", "Invalid student credentials");
      }
    } else if (role === 'guest') {
      // Guest login logic
      await AsyncStorage.setItem('loginedUser', 'guest');
      await AsyncStorage.setItem('userRole', 'guest');
      router.replace('/guest');
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <Image
        source={require("../assets/home-bg.png")}
        style={{ width: "100%", height: "100%" }}
      />
      <View
        style={{
          position: "absolute",
          flex: 1,
          flexDirection: "column",
          width: "100%",
          padding: 30,
          justifyContent: "center",
        }}
      >
        <Text style={styles.title}>
          {role === 'teacher' ? '' : role === 'student' ? '' : ''}
        </Text>
        
        <Text style={styles.label}>Username</Text>
        <View style={styles.inputGroup}>
          <TextInput
            placeholder="Username"
            style={styles.input}
            value={username}
            onChangeText={(text) => setUsername(text)}
          />
          <Entypo name="user" size={24} color={"blue"} />
        </View>
        
        <Text style={styles.label}>Password</Text>
        <View style={styles.inputGroup}>
          <TextInput
            placeholder="Password"
            style={styles.input}
            textContentType="password"
            secureTextEntry={secure}
            value={pwd}
            onChangeText={(text) => setPwd(text)}
          />
          <TouchableOpacity
            onPress={() => {
              setSecure(!secure);
              setEye(eye == "eye" ? "eye-with-line" : "eye");
            }}
          >
            <Entypo name={eye} size={24} color={"blue"} />
          </TouchableOpacity>
        </View>
        
        <View style={[styles.inputGroup, { borderBottomWidth: 0 }]}>
          <MyButton
            text={"Login"}
            style={{ width: "100%" }}
            onPress={doLogin}
          />
        </View>
        
        <TouchableOpacity activeOpacity={0.5} onPress={() => {}}>
          <Text style={{ textAlign: "center" }}>Forgot password?</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          activeOpacity={0.5} 
          onPress={() => router.back()}
          style={{ marginTop: 20 }}
        >
          <Text style={{ textAlign: "center", color: "blue" }}>
            Back to Home
          </Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 24,
    fontWeight: "600",
    color: "#0C46C4",
    textAlign: "center",
    marginBottom: 40,
  },
  label: {
    marginBottom: 8,
    fontSize: 14,
    fontWeight: "500",
  },
  input: {
    flexGrow: 1,
  },
  inputGroup: {
    flexDirection: "row",
    marginBottom: 30,
    width: "100%",
    borderBottomWidth: 1,
    borderBottomColor: "gray",
    paddingBottom: 10,
    alignItems: "center",
  },
});