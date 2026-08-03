import "./SearchBar.css";

export default function SearchBar() {
  return (
    <input
      className="searchBox"
      type="text"
      placeholder="🔍 Search Banner..."
      style={{
        background: "transparent",
        color: "#000",
        border: "2px solid #b43333",
        outline: "none",
      }}
    />
  );
}