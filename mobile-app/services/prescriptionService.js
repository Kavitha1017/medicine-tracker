import API from "./api";
import * as ImagePicker from "expo-image-picker";

/**
 * pickImageAndUpload
 * - launches image picker (camera roll)
 * - uploads to backend endpoint: POST /prescriptions/upload (field name "file")
 * - returns server response
 */
export const pickImageAndUpload = async () => {
  const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
  if (!permission.granted) {
    throw new Error("Media library permission required");
  }

  const result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ImagePicker.MediaTypeOptions.Images,
    quality: 1,
    allowsEditing: true
  });

  if (result.canceled) return null;

  const asset = result.assets[0];
  const localUri = asset.uri;
  const filename = localUri.split("/").pop();
  const match = /\.(\w+)$/.exec(filename);
  const type = match ? `image/${match[1]}` : `image`;

  const formData = new FormData();
  formData.append("file", {
    uri: localUri,
    name: filename,
    type
  });

  const res = await API.post("/prescriptions/upload", formData, {
    headers: {
      "Content-Type": "multipart/form-data"
    }
  });

  return res.data;
};
