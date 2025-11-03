import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  ArrowLongLeftIcon,
  MagnifyingGlassIcon,
} from "react-native-heroicons/solid";
import { useState, useEffect } from "react";
import { SuggestionAPI } from "../utils/SuggestionAPI";

export default function Search({ navigation }: any) {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [isSelecting, setIsSelecting] = useState(false);

  const fetchSuggestions = async (inputText: string, selecting: boolean) => {
    if (selecting) return;
    const results = await SuggestionAPI(inputText);
    setSuggestions(results);
  };

  useEffect(() => {
    const timeoutId = setTimeout(
      () => fetchSuggestions(query, isSelecting),
      400
    );
    setIsSelecting(false);
    return () => clearTimeout(timeoutId);
  }, [query]);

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

          <TextInput
            placeholder="Enter address..."
            value={query}
            onChangeText={setQuery}
            className="flex-1 text-gray-600 font-DMSans ml-3 h-12 text-lg"
          />
        </TouchableOpacity>
      </View>

      {suggestions.length > 0 && (
        <ScrollView className="mt-5 bg-white">
          <Text className="mx-5 mt-5 font-DMSansMedium text-zinc-850 text-2xl">
            Suggestions
          </Text>
          {(suggestions as any[]).map((item) => (
            <TouchableOpacity
              key={item.place_id}
              onPress={() => {
                setIsSelecting(true);
                setQuery(item.description);
                setSuggestions([]);
                // You can trigger fetching nearby places here using item.place_id
              }}
              className=" bg-white mt-5 p-5 flex-1 mx-5 rounded-xl border border-gray-100"
            >
              <Text className="font-DMSans text-gray-600">
                {item.description}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      )}
    </SafeAreaView>
  );
}
