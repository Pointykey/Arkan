import { View, Text, Image, TouchableOpacity } from "react-native";
import { ArrowUpRightIcon } from "react-native-heroicons/solid";
export default function SalahInfoCard({
  lat,
  lng,
}: {
  lat: number;
  lng: number;
}) {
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
            <Text className="font-DMSans text-lg text-zinc-800">Open Maps</Text>
            <ArrowUpRightIcon size={14} color="#27272a" />
          </TouchableOpacity>
        </View>
      </View>

      <View className="p-2 bg-gray-400/20 rounded-2xl">
        <Text className="font-DMSansSemibold text-lh text-zinc-950">
          1:15 PM
        </Text>
      </View>
    </View>
  );
}
