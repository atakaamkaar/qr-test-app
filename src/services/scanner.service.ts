import AsyncStorage from "@react-native-async-storage/async-storage";

const BASE_URL = "https://api.iranhostserver.ir";

export async function getQrDetails(guid: string) {
  const token = await AsyncStorage.getItem("token");

  const response = await fetch(`${BASE_URL}/Scaner/GetDetails?GUID=${guid}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(text || "Failed to fetch QR details");
  }

  return response.json();
}
