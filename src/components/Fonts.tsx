import { useFonts } from "expo-font";
const Fonts = () => {
  const [fontsLoaded] = useFonts({
    "DMSans-Regular": require("../../assets/fonts/DMSans-Regular.ttf"),
    "DMSans-SemiBold": require("../../assets/fonts/DMSans-SemiBold.ttf"),
    "DMSans-Italic": require("../../assets/fonts/DMSans-Italic.ttf"),
    "DMSans-Medium": require("../../assets/fonts/DMSans-Medium.ttf"),
  });
  return fontsLoaded;
};

export default Fonts;
