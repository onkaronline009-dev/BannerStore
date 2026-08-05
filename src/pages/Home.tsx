import { useState } from "react";

import Navbar from "../components/Navbar/Navbar";
import SearchBar from "../components/SearchBar/SearchBar";
import CategoryCard from "../components/CategoryCard/CategoryCard";
import BannerCard from "../components/BannerCard/BannerCard";
import Footer from "../components/Footer/Footer";

import bannerData from "../data/bannerData";

import "./Home.css";

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = [
    "All",
    "CSC",
    "Aadhar",
    "Farmer",
    "Voter",
    "PAN",
    "Ayushman Card",
    "Abha Card",
    "E-Shram Card",
  ];

  const filteredBanners =
    selectedCategory === "All"
      ? bannerData
      : bannerData.filter(
          (banner) => banner.category === selectedCategory
        );

  return (
    <>
      <Navbar />

      <SearchBar />

      <div className="home">
        <h2>Update Daily News</h2>

        <div className="categories">
          {categories.map((cat) => (
            <div
              key={cat}
              onClick={() => setSelectedCategory(cat)}
            >
              <CategoryCard title={cat} />
            </div>
          ))}
        </div>

        <h2>{selectedCategory} BANNERS</h2>

        <div className="bannerGrid">
          {filteredBanners.map((banner) => (
            <BannerCard
              key={banner.id}
              id={banner.id}
              title={banner.title}
              category={banner.category}
              price={banner.price}
              image={banner.image}
            />
          ))}
        </div>
      </div>

      <Footer />
    </>
  );
}