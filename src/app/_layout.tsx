import { initializeDatabase } from "@/database/initialize-db";
import { Stack } from "expo-router";
import { SQLiteProvider } from "expo-sqlite";

export default function RootLayout() {
  return (
    <SQLiteProvider databaseName="anitrack.db" onInit={initializeDatabase}>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen
          name="anime/[id]"
          options={{
            headerShown: true,
            title: "Detalhes",
            headerStyle: { backgroundColor: "#111827" },
            headerTintColor: "#FFFFFF",
            headerTitleStyle: { fontWeight: "bold" },
          }}
        />
      </Stack>
    </SQLiteProvider>
  );
}