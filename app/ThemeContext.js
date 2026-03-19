import React, { createContext, useContext, useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

const ThemeContext = createContext();

const lightTheme = {
  current: "light",
  background: "#FFFFFF",
  color: "#000000",
  amitBlue: "#0C46C4",
  primary: "#28C2A0",
};

const darkTheme = {
  current: "dark",
  background: "#222222",
  color: "#FFFFFF",
  amitBlue: "#9bb9f9",
  primary: "#5fe4c8",
};

export function ThemeProvider({ children }) {
  const [isDark, setIsDark] = useState(false);

  // Load saved theme preference on app start
  useEffect(() => {
    const load = async () => {
      try {
        const saved = await AsyncStorage.getItem("appTheme");
        if (saved === "dark") setIsDark(true);
      } catch (e) {}
    };
    load();
  }, []);

  const toggleTheme = async () => {
    const next = !isDark;
    setIsDark(next);
    try {
      await AsyncStorage.setItem("appTheme", next ? "dark" : "light");
    } catch (e) {}
  };

  const theme = isDark ? { ...darkTheme } : { ...lightTheme };
  theme.toggleTheme = toggleTheme;

  return (
    <ThemeContext.Provider value={theme}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useThemeContext() {
  return useContext(ThemeContext);
}