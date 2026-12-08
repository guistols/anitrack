import { Tabs } from "expo-router";
import { BookBookmark, House } from "lucide-react-native";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerStyle: { backgroundColor: "#111827" },
        headerTintColor: "#FFFFFF",
        headerTitleStyle: { fontWeight: "bold" },
        tabBarStyle: {
          backgroundColor: "#1F2937",
          borderTopColor: "#374151",
        },
        tabBarActiveTintColor: "#8B5CF6",
        tabBarInactiveTintColor: "#9CA3AF",
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          headerTitle: "AniTrack",
          tabBarIcon: () => (
            <House color={"#9CA3AF"}/> 
          )
        }}
      />
      <Tabs.Screen
        name="my-list"
        options={{
          title: "Minha lista",
          tabBarIcon: () => (
            <BookBookmark color={"#9CA3AF"}/> 
          )
        }}
      />
    </Tabs>
  );
}