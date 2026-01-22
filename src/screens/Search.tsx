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
  MapPinIcon,
  ArrowUpLeftIcon,
} from "react-native-heroicons/solid";
import * as Location from "expo-location";
import { useState, useEffect, useRef } from "react";
import { SuggestionAPI } from "../utils/SuggestionAPI";
import MosqueSearchCard from "../components/MosqueSearchCard";

export default function Search({ navigation }: any) {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [isSelecting, setIsSelecting] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const inputRef = useRef<TextInput>(null);
  const [location, setLocation] = useState<Location.LocationObject | null>(
    null
  );
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const getLocation = async () => {
    try {
      // Request foreground permissions
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        setErrorMsg("Permission to access location was denied");
        return;
      }

      // Get current location
      const loc = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });

      setLocation(loc);
    } catch (error) {
      console.error(error);
      setErrorMsg("Error getting location");
    }
  };
  const fetchSuggestions = async (inputText: string, selecting: boolean) => {
    if (selecting) {
      setShowResults(true);
      return;
    }
    if (!location?.coords) return;
    const results = await SuggestionAPI(
      inputText,
      location?.coords.latitude,
      location?.coords.longitude
    );
    setSuggestions(results);
  };

  useEffect(() => {
    const timeoutId = setTimeout(
      () => fetchSuggestions(query, isSelecting),
      200
    );
    setIsSelecting(false);
    setShowResults(false);
    return () => clearTimeout(timeoutId);
  }, [query]);

  useEffect(() => {
    getLocation();
    const timer = setTimeout(() => {
      inputRef.current?.focus();
    }, 300);
    return () => clearTimeout(timer);
  }, []);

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
            ref={inputRef}
            placeholder="Enter address..."
            value={query}
            onChangeText={setQuery}
            className="flex-1 text-gray-600 font-DMSans ml-3 h-12 text-lg"
          />
        </TouchableOpacity>
      </View>

      <View className="bg-white flex-1 mt-5">
        {suggestions.length > 0 && (
          <ScrollView showsVerticalScrollIndicator={false}>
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
                }}
                className=" bg-white mt-5 p-5 flex-1 flex-row justify-between items-center mx-5 rounded-xl border border-gray-100"
              >
                <MapPinIcon color="gray" size={24} />
                <Text className="font-DMSans text-gray-600 break-words w-64">
                  {item.description}
                </Text>
                <ArrowUpLeftIcon color="gray" size={16} />
              </TouchableOpacity>
            ))}
          </ScrollView>
        )}

        {showResults && (
          <ScrollView showsVerticalScrollIndicator={false}>
            <Text className="mx-5 mt-5 font-DMSansMedium text-zinc-850 text-2xl">
              Search Results
            </Text>
            <MosqueSearchCard />
          </ScrollView>
        )}
      </View>
    </SafeAreaView>
  );
}
