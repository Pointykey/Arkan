import { Text, TouchableOpacity } from "react-native";
import { MagnifyingGlassIcon } from "react-native-heroicons/solid";
import { useNavigation } from "@react-navigation/native";
export default function SearchBar() {
  const navigation = useNavigation();
  return (
    <TouchableOpacity
      onPress={() => navigation.navigate("Search" as never)}
      className="bg-white flex-row items-center mt-5 mx-5 px-5"
      style={{ height: 60, borderRadius: 30 }}
    >
      <MagnifyingGlassIcon color="gray" />

      <Text className="text-gray-400 font-DMSans ml-3 text-lg">
        Search Mosques...
      </Text>
    </TouchableOpacity>
  );
}
