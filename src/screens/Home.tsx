import { useEffect, useState } from "react";
import * as Location from "expo-location";
import { SafeAreaView } from "react-native-safe-area-context";
import { View, Text, Image, ScrollView, Button, Alert } from "react-native";
import SearchBar from "../components/SearchBar";
import FollowCard from "../components/FollowCard";
import SalahInfoCard from "../components/SalahInfoCard";
import { NearbyMosqueAPI } from "../utils/NearbyMosqueAPI";
import { Trunculate } from "../utils/Trunculate";

export default function Home() {
  const [location, setLocation] = useState<Location.LocationObject | null>(
    null
  );
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [mosques, setMosques] = useState([]);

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

      const mosqueData = await NearbyMosqueAPI(
        loc.coords.latitude,
        loc.coords.longitude
      );
      setMosques(mosqueData);
    } catch (error) {
      console.error(error);
      setErrorMsg("Error getting location");
    }
  };

  useEffect(() => {
    getLocation();
  }, []);
  return (
    <SafeAreaView className="bg-gray-100 flex-1">
      <ScrollView showsVerticalScrollIndicator={false}>
        <View className="flex-row justify-center items-center mt-5">
          <Image
            source={require("../../assets/img/arkanLogo.png")}
            style={{ height: 70, width: 70 }}
          />
          <Text className="text-3xl -ml-2 text-gray-700 font-DMSansSemiBold">
            Arkan
          </Text>
        </View>
        <SearchBar />
        <Text className="mt-5 text-2xl text-zinc-800 font-DMSansMedium mx-5">
          Mosques you follow
        </Text>
        <FollowCard />
        <Text className="mt-5 text-2xl text-zinc-800 font-DMSansMedium mx-5">
          Nearest Jama'ah of Juma'ah
        </Text>

        {mosques.length > 0 && (
          <ScrollView showsVerticalScrollIndicator={false}>
            {(mosques as any[]).map((item) => (
              <SalahInfoCard
                name={Trunculate(item.name, 12)}
                key={item.place_id}
              />
            ))}
          </ScrollView>
        )}
      </ScrollView>
    </SafeAreaView>

    //make apis, utils to  ... if exceeds certain word limit, google maps api
    //more info cards instead of Open Maps, info card to show Jama'ah times
  );
}
