import axios from "axios";
export async function SuggestionAPI(inputText: string) {
  if (inputText.length < 3) return [];

  try {
    const response = await axios.post(
      "https://6907a8ee003dfcdc486e.sgp.appwrite.run",

      {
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
