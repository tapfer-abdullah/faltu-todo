import { Stack } from "expo-router";
import "../global.css";

export default function RootLayout() {
  // The Stack component initializes the NavigationContainer internally
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{
          headerShown: false,
          // This ensures the index route is recognized immediately
        }}
      />
    </Stack>
  );
}
