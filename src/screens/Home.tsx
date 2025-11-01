import { SafeAreaView } from "react-native-safe-area-context";
import { View, Text } from "react-native";
import SearchBar from "../components/SearchBar";

export default function Home() {
  return (
    <SafeAreaView className="bg-gray-100 flex-1">
      <SearchBar />
    </SafeAreaView>
  );
}
