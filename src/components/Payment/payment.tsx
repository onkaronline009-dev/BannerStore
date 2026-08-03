interface Props {
  onBuy: () => void;
}

export default function Payment({ onBuy }: Props) {
  return (
    <button
      onClick={onBuy}
      style={{
        width: "100%",
        padding: "15px",
        background: "#0d6efd",
        color: "#fff",
        border: "none",
        borderRadius: "8px",
        fontSize: "18px",
        fontWeight: "bold",
        cursor: "pointer",
        marginTop: "15px",
      }}
    >
      Buy & Download ₹20
    </button>
  );
}