import React from 'react';
import "./CameraToolBar.2.css"
import { FaCamera } from "react-icons/fa";
import { GrGallery } from "react-icons/gr";

const CameraToolBar = ({ canCapture, handleCapture, handleGallery }) => {

  return (
    <nav className="cameraToolBar">

      {/* Gallery Button */}
      <div className="toolbar-spacer">
        <button className="toolbar-btn toolbar-btn--secondary"
          onClick={() => {
            handleGallery();
          }}
        >
          <GrGallery className="gallery-icon" />
        </button>
      </div>


      {/* Camera Button */}
      <div className="toolbar-spacer">
        <button
          className="toolbar-btn toolbar-btn--primary"
          disabled={!canCapture}
          onClick={handleCapture}
        >
          <FaCamera className="camera-icon" />
        </button>
      </div>

      <div className="toolbar-spacer">
      </div>

    </nav>
  );
};

export default CameraToolBar;