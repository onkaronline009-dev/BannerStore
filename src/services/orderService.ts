import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase/firebase";

export const saveOrder = async (formData: any) => {
  try {
    const docRef = await addDoc(collection(db, "orders"), {
      ...formData,
      amount: 20,
      paymentStatus: "Pending",
      createdAt: serverTimestamp(),
    });

    return docRef.id;
  } catch (error) {
    console.error("Order Save Error:", error);
    throw error;
  }
};