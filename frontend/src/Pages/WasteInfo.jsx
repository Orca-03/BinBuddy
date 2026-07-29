import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import WasteReportCard from "../Components/WasteReportCard";
import "./WasteInfo.css"

export default function WasteInfo({ scanState, setScanState, photo }) {

  const navigate = useNavigate();
  const [prediction, setPrediction] = useState(null);
  const [photoUrl, setPhotoUrl] = useState(null);

  useEffect(() => {
    if (!photo) {
      setPhotoUrl(null);
      return;
    }

    const url = URL.createObjectURL(photo);
    setPhotoUrl(url);

    return () => URL.revokeObjectURL(url);
  }, [photo]);

  useEffect(() => {
    if (scanState !== "evaluated" || !photo) return;

    const sendImage = async () => {
      const formData = new FormData();

      formData.append("file", photo, "image.jpg");

      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/classify`,
        {
          method: "POST",
          body: formData
        }
      );

      const result = await response.json();
      setPrediction(result);
    };

      sendImage();
  }, [scanState, photo]);


  return (
    <div className="wasteInfo">
      <h1>Waste Info</h1>

      {(scanState === "preview" || scanState === "evaluated") && 
          <div className="photoFrame">
            {photo && photoUrl && (
              <img
                src={photoUrl}
                alt="captured"
              />
            )}
          </div>
      }

      {scanState === "rejected" &&
        <div>
          <h3>Bad Picture</h3>
          <p>Please retake the picture and ensure the item is fully visible.</p>
        </div>
      }
      
      <div className="actionRow">
        <button 
          onClick={() => {
            navigate("/");
            setScanState("idle"); 
          }} id="retake-button">
          Retake</button>

        {scanState === "preview" && 
          <button onClick={() => 
            setScanState("evaluated")} id="confirm-button">
          Confirm</button> 
        }
      </div>

      {scanState === "evaluated" && prediction && (
        <WasteReportCard prediction={prediction} />
      )}

    </div>
  );
}