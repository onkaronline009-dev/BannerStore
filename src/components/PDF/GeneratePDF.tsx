<button>Generate PDF</button>
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

export default function GeneratePDF() {
  const generatePDF = async () => {
    const front = document.getElementById("frontCard");
    const back = document.getElementById("backCard");

    if (!front || !back) {
      alert("Card Preview सापडला नाही.");
      return;
    }

    // Front Card
    const frontCanvas = await html2canvas(front, {
      scale: 3,
      useCORS: true,
    });

    // Back Card
    const backCanvas = await html2canvas(back, {
      scale: 3,
      useCORS: true,
    });

    const frontImg = frontCanvas.toDataURL("image/png");
    const backImg = backCanvas.toDataURL("image/png");

    const pdf = new jsPDF("p", "mm", "a4");

    // Front Page
    pdf.addImage(frontImg, "PNG", 10, 10, 190, 120);

    // Back Page
    pdf.addPage();
    pdf.addImage(backImg, "PNG", 10, 10, 190, 120);

    pdf.save("Farmer-ID-Card.pdf");
  };

  return (
    <button
      onClick={generatePDF}
      style={{
        marginTop: "20px",
        padding: "12px 25px",
        background: "#198754",
        color: "#fff",
        border: "none",
        borderRadius: "8px",
        cursor: "pointer",
        fontSize: "18px",
      }}
    >
      Generate PDF
    </button>
  );
}