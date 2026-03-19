import { Stack } from "expo-router";
import { AppProvider } from "./AppContext";
import { ThemeProvider } from "./ThemeContext";

export default function RootLayout() {
  return (
    <ThemeProvider>
      <AppProvider>
        <Stack>
          <Stack.Screen name="index" options={{ headerShown: false }} />
          <Stack.Screen name="home" options={{ headerShown: false }} />
          <Stack.Screen name="login" options={{ headerShown: false }} />

          {/* Teacher Screens */}
          <Stack.Screen name="teachers/index" options={{ headerShown: false }} />
          <Stack.Screen name="teachers/homework" options={{ headerShown: false }} />
          <Stack.Screen name="teachers/attendance" options={{ headerShown: false }} />
          <Stack.Screen name="teachers/result" options={{ headerShown: false }} />
          <Stack.Screen name="teachers/solution" options={{ headerShown: false }} />
          <Stack.Screen name="teachers/notice&event" options={{ headerShown: false }} />
          <Stack.Screen name="teachers/exam-routine" options={{ headerShown: false }} />
          <Stack.Screen name="teachers/add-account" options={{ headerShown: false }} />

          {/* Student Screens */}
          <Stack.Screen name="students/index" options={{ headerShown: false }} />
          <Stack.Screen name="students/homework" options={{ headerShown: false }} />
          <Stack.Screen name="students/attendance" options={{ headerShown: false }} />
          <Stack.Screen name="students/result" options={{ headerShown: false }} />
          <Stack.Screen name="students/first-term-result" options={{ headerShown: false }} />
          <Stack.Screen name="students/second-term-result" options={{ headerShown: false }} />
          <Stack.Screen name="students/exam-routine" options={{ headerShown: false }} />
          <Stack.Screen name="students/solution" options={{ headerShown: false }} />
          <Stack.Screen name="students/quiz" options={{ headerShown: false }} />
          <Stack.Screen name="students/quiz-start" options={{ headerShown: false }} />
          <Stack.Screen name="students/quiz-question" options={{ headerShown: false }} />
          <Stack.Screen name="students/quiz-score" options={{ headerShown: false }} />
          <Stack.Screen name="students/ask-question" options={{ headerShown: false }} />

          {/* Student Nav Menu Screens */}
          <Stack.Screen name="students/school-profile" options={{ headerShown: false }} />
          <Stack.Screen name="students/publication-profile" options={{ headerShown: false }} />
          <Stack.Screen name="students/emergency-contacts" options={{ headerShown: false }} />
          <Stack.Screen name="students/settings" options={{ headerShown: false }} />
        </Stack>
      </AppProvider>
    </ThemeProvider>
  );
}