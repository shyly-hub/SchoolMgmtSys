// themes/use-theme.js
import { useThemeContext } from "../app/ThemeContext";

export function useTheme() {
  return useThemeContext();
}

export function useThemeStyles() {
  const theme = useThemeContext();
  return {
    container: { flex: 1, backgroundColor: theme.background },
    text: { color: theme.color },
    // add more common styles here
  };
}