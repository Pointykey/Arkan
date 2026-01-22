import { Image, View, Text, TouchableOpacity } from "react-native";
import { BlurView } from "expo-blur";
import { HeartIcon, ChevronRightIcon } from "react-native-heroicons/solid";
import { Trunculate } from "../utils/Trunculate";
export default function FollowCard() {
  return (
    <View
      className="bg-blue-600/30 mt-5 mx-5 rounded-3xl"
      style={{ height: 300, width: 230 }}
    >
      <View className="flex-row justify-end">
        <TouchableOpacity className="p-2 rounded-full mr-5 mt-5 bg-white/50">
          <HeartIcon color="red" size={16} />
        </TouchableOpacity>
      </View>
      <View
        className="items-center justify-center -mt-5"
        style={{
          shadowColor: "blue",
          shadowOffset: { width: 0, height: 50 },
          shadowRadius: 40,
          shadowOpacity: 0.6,
        }}
      >
        <Image
          source={require("../../assets/img/mosqueBlue.png")}
          style={{ height: 180, width: 180 }}
        />
      </View>

      <BlurView className="flex-1 p-5">
        <View className="flex-1 items-center justify-center">
          <Text className="font-DMSansSemiBold text-2xl text-zinc-950">
            {Trunculate("Mokarri Masjid", 16)}
          </Text>
          <TouchableOpacity className="flex-row justify-center items-center">
            <Text className="font-DMSans text-zinc-800">More details</Text>
            <ChevronRightIcon size={12} color="#27272a" />
          </TouchableOpacity>
        </View>
      </BlurView>
    </View>
  );
}
