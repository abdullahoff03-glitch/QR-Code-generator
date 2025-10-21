import { useState } from "react";

export const QrCode = () => {
  const [img, setImg] = useState("");
  const [loading, setLoading] = useState(false);
  const [qrData, setQrData] = useState("Abdullah");
  const [qrSize, setQrSize] = useState("150");

  async function generateQR() {
    setLoading(true);
    try {
      const url = `https://api.qrserver.com/v1/create-qr-code/?data=${encodeURIComponent(
        qrData
      )}&size=${qrSize}x${qrSize}`;
      setImg(url);
    } catch (error) {
      console.error("Error generating QR code", error);
    } finally {
      setLoading(false);
    }
  }

  function downloadQR() {
    fetch(img)
      .then((response) => response.blob())
      .then((blob) => {
        const link = document.createElement("a");
        link.href = URL.createObjectURL(blob);
        link.download = "qrcode.png";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      })
      .catch((error) =>{
        console.error("Error downloading QR code", error);
      });
  }

  return (
    <div className="app-container">
      <div className="border">
        <h1>QR CODE GENERATOR</h1>
        {loading && <p className="loading">Please wait...</p>}
        {img && <img src={img} className="qr-code-image" />}
        <div className="inputField">
          <label htmlFor="dataInput" className="input-label">
            Link For QR Code:
          </label>
          <input
            type="text"
            value={qrData}
            disabled={loading}
            id="dataInput"
            placeholder="Enter Your Link Here"
            onChange={(e) => setQrData(e.target.value)}
          />
        </div>
        <div className="inputField">
          <label htmlFor="size-input" className="input-label">
            Image Size (Eg: 150) :
          </label>
          <input
            type="text"
            value={qrSize}
            id="sizeInput"
            placeholder="Enter Image Size"
            onChange={(e) => setQrSize(e.target.value)}
          />
        </div>
        <div className="button-div">
          <button className="genarate-btn" onClick={generateQR}>
            Genatate QR Code
          </button>
          <button className="download-btn" onClick={downloadQR}>
            Download QR Code
          </button>
        </div>
      </div>
    </div>
  );
};
