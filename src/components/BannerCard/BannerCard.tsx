import { useNavigate } from "react-router-dom";
import "./BannerCard.css";

type Props = {
  id: number;
  title: string;
  category: string;
  price: number;
  image: string;
};

export default function BannerCard({
  id,
  title,
  category,
  price,
  image,
}: Props) {
  const navigate = useNavigate();

  const handleClick = () => {
    if (category === "Farmer") {
      navigate("/farmer-id");
    } else {
      navigate(`/banner/${id}`);
    }
  };

  return (
    <div className="bannerCard">
      <img src={image} alt={title} />

      <h3>{title}</h3>

      <p>
        <strong>Category:</strong> {category}
      </p>

      <p>
        <strong>Price:</strong> ₹{price}
      </p>

      <button onClick={handleClick}>
        View Banner
      </button>
    </div>
  );
}