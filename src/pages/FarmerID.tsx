import { useState } from "react";
import FarmerForm from "../components/FarmerForm/FarmerForm";
import FarmerCard from "../components/FarmerCard/FarmerCard";
import Payment from "../components/Payment/payment";

import { uploadPhoto } from "../services/storageService";
import { saveOrder } from "../services/orderService";

export default function FarmerID() {
  const [formData, setFormData] = useState({
    photo: "",
    englishName: "",
    marathiName: "",
    gender: "",
    caste: "",
    dob: "",
    aadhar: "",
    mobile: "",
    farmerId: "",
    address: "",

    lands: [
      {
        village: "",
        khata: "",
        khasra: "",
        land: "",
      },
    ],
  });

  const handleBuy = async () => {
    try {
      console.log("Step 1 : Uploading Photo...");

      let photoUrl = "";

      if (formData.photo) {
        photoUrl = await uploadPhoto(formData.photo);
      }

      console.log("Photo Uploaded");

      const newData = {
        ...formData,
        photo: photoUrl,
      };

      console.log("Step 2 : Saving Order...");

      const orderId = await saveOrder(newData);

      console.log("Order Saved :", orderId);

      alert(
        "Order Saved Successfully\n\nOrder ID : " + orderId
      );
    } catch (error) {
      console.error("Full Error :", error);

      alert("Order Save Failed");
    }
  };

  return (
    <div
      style={{
        display: "flex",
        gap: "60px",
        padding: "20px",
        alignItems: "flex-start",
      }}
    >
      <FarmerForm
        formData={formData}
        setFormData={setFormData}
      />

      <div>
        <FarmerCard formData={formData} />

        <div
          style={{
            marginTop: "20px",
            textAlign: "center",
          }}
        >
          <Payment onBuy={handleBuy} />
        </div>
      </div>
    </div>
  );
}