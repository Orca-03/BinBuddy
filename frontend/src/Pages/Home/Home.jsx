import { useNavigate } from "react-router-dom";
import { useState } from "react";

import Camera from "../../Components/Home_Components/Camera";
import {
  pickImage,
  uploadImage,
} from "../../Components/Home_Components/FileUpload";
import CameraToolBar from "../../Components/Home_Components/CameraToolBar";
import ImageValidator from "../../Components/Home_Components/ImageValidator";
import "./Home.2.css";

export default function Home({ setScanState, setPhoto, setRejectionReason}) {
  const navigate = useNavigate();
  const [cameraAPI, setCameraAPI] = useState(null);

  async function processImage(file) {
    if (!file) return;
    try {
      await ImageValidator(file, setRejectionReason);
      setPhoto(file);
      setScanState("preview");
      navigate("/Waste_Info");

    } catch (err) {
      console.error(err.message);
      setRejectionReason(err.message);
      setScanState("rejected");
      navigate("/Waste_Info");
    }
  }

  async function handleCapture() {
    if (!cameraAPI) return;
    const image = await cameraAPI.takePhoto();
    processImage(image);
  }

  async function handleGallery() {
    console.log("HANDLE GALLERY START");
    const file = await pickImage();
    console.log("FILE RECEIVED:", file);
    processImage(file);
  }
  return (
    <div className="home">
      <h1>BinBuddy</h1>
      <p>"Every piece of garbage deserves a proper end"</p>

      <div className="camera-card">
        <Camera setCameraAPI={setCameraAPI} />
      </div>

      <CameraToolBar
        canCapture={!!cameraAPI}
        handleCapture={handleCapture}
        handleGallery={handleGallery}
      />
    </div>
  );
}
