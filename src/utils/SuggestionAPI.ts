import axios from "axios";
export async function SuggestionAPI(
  inputText: string,
  lat: number,
  lng: number
) {
  if (inputText.length < 3) return [];

  try {
    const response = await axios.post(
      "https://6907a8ee003dfcdc486e.sgp.appwrite.run",

      {
        lat: lat,
        lng: lng,
        input: inputText,
        method: "POST",
        path: "/suggestions",
      }
    );

    return response.data.predictions || [];
  } catch (error) {
    console.error("Error fetching suggestions:", error);
    return [];
  }
}
