import { View, Text, Image, TouchableOpacity } from "react-native";
import { ArrowRightIcon, HeartIcon } from "react-native-heroicons/solid";

export default function MosqueSearchCard() {
  return (
    <View className="flex-row bg-gray-200 mt-5 mx-5 rounded-xl p-5 items-center justify-between">
      <View className="flex-row items-center">
        <View className="p-2 bg-blue-600/30 rounded-full">
          <Image
            source={require("../../assets/img/mosqueBlue.png")}
            style={{ height: 40, width: 40 }}
          />
        </View>

        <View className="ml-5">
          <Text className="font-DMSansMedium text-2xl text-zinc-950">
            Jannati Masjid
          </Text>

          <TouchableOpacity className="flex-row items-center -mt-2">
            <Text className="font-DMSans text-lg text-zinc-800 mr-1">
              See more
            </Text>
            <ArrowRightIcon size={14} color="#27272a" />
          </TouchableOpacity>
        </View>
      </View>

      <TouchableOpacity className="p-2 rounded-full bg-white/50">
        <HeartIcon color="red" size={16} />
      </TouchableOpacity>
    </View>
  );
}
