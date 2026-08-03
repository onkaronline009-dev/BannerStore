import "./FarmerForm.css";

interface Props {
  formData: any;
  setFormData: any;
}

export default function FarmerForm({
  formData,
  setFormData,
}: Props) {

  // ------------------------
  // Normal Inputs
  // ------------------------

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement |
      HTMLTextAreaElement |
      HTMLSelectElement
    >
  ) => {

    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });

  };

  // ------------------------
  // Photo Upload
  // ------------------------

  const handlePhoto = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {

    if (
      e.target.files &&
      e.target.files[0]
    ) {

      const reader = new FileReader();

      reader.onload = () => {

        setFormData({
          ...formData,
          photo: reader.result,
        });

      };

      reader.readAsDataURL(
        e.target.files[0]
      );

    }

  };

  // ------------------------
  // Land Change
  // ------------------------

  const handleLandChange = (
    index: number,
    field: string,
    value: string
  ) => {

    const updatedLands = [...formData.lands];

    updatedLands[index] = {
      ...updatedLands[index],
      [field]: value,
    };

    setFormData({

      ...formData,

      lands: updatedLands,

    });

  };

  // ------------------------
  // Add Land
  // ------------------------

  const addLand = () => {

    setFormData({

      ...formData,

      lands: [

        ...formData.lands,

        {

          village: "",

          khata: "",

          khasra: "",

          land: "",

        },

      ],

    });

  };

  // ------------------------
  // Remove Land
  // ------------------------

  const removeLand = (
    index: number
  ) => {

    if (
      formData.lands.length === 1
    ) {

      alert(
        "किमान एक Land आवश्यक आहे."
      );

      return;

    }

    const updatedLands =
      formData.lands.filter(
        (_: any, i: number) =>
          i !== index
      );

    setFormData({

      ...formData,

      lands: updatedLands,

    });

  };

  return (

    <div className="farmer-form">
    
{/* Farmer ID */}
      <label>Farmer ID</label>
      <input
        type="text"
        name="farmerId"
        value={formData.farmerId}
        onChange={handleChange}
      />
        {/* Aadhaar */}
      <label>Aadhaar Number</label>
      <input
        type="text"
        name="aadhar"
        value={formData.aadhar}
        onChange={handleChange}
      />
       {/* Mobile */}
      <label>Mobile Number</label>
      <input
        type="text"
        name="mobile"
        value={formData.mobile}
        onChange={handleChange}
      />

      <h2>Farmer ID Form</h2>
            {/* Photo */}
      <label>Photo</label>
      <input
        type="file"
        accept="image/*"
        onChange={handlePhoto}
      />
       

      {/* English Name */}
      <label>English Name</label>
      <input
        type="text"
        name="englishName"
        value={formData.englishName}
        onChange={handleChange}
      />

      {/* Marathi Name */}
      <label>Marathi Name</label>
      <input
        type="text"
        name="marathiName"
        value={formData.marathiName}
        onChange={handleChange}
      />
       {/* DOB */}
      <label>Date Of Birth</label>
      <input
        type="date"
        name="dob"
        value={formData.dob}
        onChange={handleChange}
      />

      {/* Gender */}
      <label>Gender</label>
      <select
        name="gender"
        value={formData.gender}
        onChange={handleChange}
      >
        <option value="">Select</option>
        <option>Male</option>
        <option>Female</option>
      </select>

      {/* Caste */}
      <label>Caste</label>
      <input
        type="text"
        name="caste"
        value={formData.caste}
        onChange={handleChange}
      />

               <label>Address</label>
      <textarea
        rows={4}
        name="address"
        value={formData.address}
        onChange={handleChange}
      />

      <hr />

      <h3>Land Details</h3>

      {formData.lands?.map((item: any, index: number) => (
        <div
          key={index}
          style={{
            border: "1px solid #ccc",
            padding: "15px",
            marginBottom: "15px",
            borderRadius: "8px",
          }}
        >
          <h4>Land {index + 1}</h4>

          <label>Village</label>
          <input
            type="text"
            value={item.village}
            onChange={(e) =>
              handleLandChange(index, "village", e.target.value)
            }
          />

          <label>Khata Number</label>
          <input
            type="text"
            value={item.khata}
            onChange={(e) =>
              handleLandChange(index, "khata", e.target.value)
            }
          />

          <label>Khasra Number</label>
          <input
            type="text"
            value={item.khasra}
            onChange={(e) =>
              handleLandChange(index, "khasra", e.target.value)
            }
          />

          <label>Land Area</label>
          <input
            type="text"
            value={item.land}
            onChange={(e) =>
              handleLandChange(index, "land", e.target.value)
            }
          />

          {formData.lands.length > 1 && (
            <button
              type="button"
              onClick={() => removeLand(index)}
              style={{
                marginTop: "10px",
                width: "100%",
                padding: "10px",
                background: "#dc3545",
                color: "#fff",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer",
              }}
            >
              Remove Land
            </button>
          )}
        </div>
      ))}

      <button
        type="button"
        onClick={addLand}
        style={{
          width: "100%",
          padding: "12px",
          background: "green",
          color: "#fff",
          border: "none",
          borderRadius: "6px",
          fontSize: "16px",
          fontWeight: "bold",
          cursor: "pointer",
          marginBottom: "20px",
        }}
      >
        + Add New Land
      </button>

  
    </div>
  );
}