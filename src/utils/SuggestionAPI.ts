import axios from "axios";

//const GOOGLE_PLACES_API_KEY = "AIzaSyBfDU41YZ0vFH2He3nD0DNWm029Le9Pnh0";

export async function SuggestionAPI(inputText: string) {
  if (inputText.length < 3) return [];

  try {
    // const response = await axios.get(
    //   "https://maps.googleapis.com/maps/api/place/autocomplete/json",
    //   {
    //     params: {
    //       input: inputText,
    //       key: GOOGLE_PLACES_API_KEY,
    //       components: "country:in",
    //     },
    //   }
    // );

    const response = await axios.get(
      "https://6907a8ee003dfcdc486e.sgp.appwrite.run",
      {
        params: {
          input: inputText,
        },
      }
    );

    return response.data || [];
  } catch (error) {
    console.error("Error fetching suggestions:", error);
    return [];
  }
}
