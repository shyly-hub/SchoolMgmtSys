import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useTheme } from "../themes/use-theme";

export default function ImageButton({
  text = "",
  icon,
  backgroundColor,
  color,
  style,
  onPress = () => {},
  isDark,        // optional override — pass isDark=false to force light mode colors
}) {
  const theme = useTheme();

  // If isDark is explicitly passed, use it. Otherwise use theme.
  const darkMode = isDark !== undefined ? isDark : theme.current === "dark";

  if (!backgroundColor) {
    backgroundColor = (darkMode ? "#1E4040" : theme.primary + "25");
  }
  if (!color) {
    color = darkMode ? "#FFFFFF" : "#333333";
  }

  return (
    <TouchableOpacity onPress={onPress} style={styles.container}>
      <View style={[styles.container, style]}>
        <View style={[styles.button, { backgroundColor }]}>
          <Image source={icon} style={{ width: 68, height: 68 }} />
        </View>
        <Text style={{ color }}>{text}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
  },
  button: {
    flex: 1,
    borderRadius: 18,
    padding: 12,
    alignItems: "center",
    aspectRatio: 1,
  },
});