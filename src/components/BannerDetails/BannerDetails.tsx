import { useParams, useNavigate } from "react-router-dom";
import { auth } from "../../firebase/firebase";
import bannerData from "../../data/bannerData";

export default function BannerDetails() {

  const { id } = useParams();

  const navigate = useNavigate();

  const banner = bannerData.find(
    (item) => item.id === Number(id)
  );

  if (!banner) {

    return (
      <h2
        style={{
          textAlign: "center",
          marginTop: "50px",
        }}
      >
        Banner Not Found
      </h2>
    );
  }

  const handleBuy = () => {

    if (!auth.currentUser) {

      alert("Please Login First");

      navigate("/login");

      return;

    }

    navigate("/payment");

  };

  return (

    <div
      style={{
        maxWidth: "900px",
        margin: "40px auto",
        padding: "20px",
        textAlign: "center",
      }}
    >

      <img
        src={banner.image}
        alt={banner.title}
        style={{
          width: "100%",
          maxHeight: "450px",
          objectFit: "cover",
          borderRadius: "15px",
        }}
      />

      <h1>{banner.title}</h1>

      <h3>Category : {banner.category}</h3>

      <h2>Price : ₹{banner.price}</h2>

      <p>
        Premium HD Banner.
        Payment केल्यानंतर Download करता येईल.
      </p>

      <button
        onClick={handleBuy}
        style={{
          background: "#0d6efd",
          color: "white",
          border: "none",
          padding: "14px 30px",
          borderRadius: "10px",
          fontSize: "18px",
          cursor: "pointer",
        }}
      >
        Buy & Download
      </button>

    </div>

  );

}