import { SafeAreaView } from "react-native-safe-area-context";
import { View, Text, Image, ScrollView } from "react-native";
import SearchBar from "../components/SearchBar";
import FollowCard from "../components/FollowCard";
import SalahInfoCard from "../components/SalahInfoCard";

export default function Home() {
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
        <SalahInfoCard />
      </ScrollView>
    </SafeAreaView>

    //make apis, utils to  ... if exceeds certain word limit, google maps api
    //more info cards instead of Open Maps, info card to show Jama'ah times
  );
}
