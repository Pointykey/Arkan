import axios from "axios";
export async function NearbyMosqueAPI(lat: number, lng: number) {
  try {
    const response = await axios.post(
      "https://6907a8ee003dfcdc486e.sgp.appwrite.run",

      {
        lat: lat,
        lng: lng,
        method: "POST",
        path: "/nearby_mosques",
      }
    );

    return response.data.results || [];
  } catch (error) {
    console.error("Error fetching nearby mosques:", error);
    return [];
  }
}
