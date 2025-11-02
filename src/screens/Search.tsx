import { View, Text, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  ArrowLongLeftIcon,
  MagnifyingGlassIcon,
} from "react-native-heroicons/solid";
export default function Search({ navigation }: any) {
  return (
    <SafeAreaView className="flex-1 bg-gray-100">
      <View className="flex-row items-center justify-center mt-5 mx-5">
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          className="p-5 rounded-full bg-white"
        >
          <ArrowLongLeftIcon color="gray" />
        </TouchableOpacity>

        <TouchableOpacity
          className="bg-white flex-1 flex-row items-center ml-3 p-5"
          style={{ height: 60, borderRadius: 30 }}
        >
          <MagnifyingGlassIcon color="gray" />

          <Text className="text-gray-400 font-DMSans ml-3 text-lg">
            Search Mosques...
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
