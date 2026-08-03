import { ref, uploadString, getDownloadURL } from "firebase/storage";
import { storage } from "../firebase/firebase";

export const uploadPhoto = async (photo: string) => {
  if (!photo) return "";

  const fileName = `photos/${Date.now()}.png`;

  const storageRef = ref(storage, fileName);

  await uploadString(storageRef, photo, "data_url");

  const url = await getDownloadURL(storageRef);

  return url;
};