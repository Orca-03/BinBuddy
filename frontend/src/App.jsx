import { Routes, Route } from "react-router-dom";
import { useEffect, useState } from "react";
import { getCookie, setCookie } from "./Components/Cookies";
import Navbar from "./Components/Navbar/Navbar";
import Home from "./Pages/Home/Home";
import LearnMore from "./Pages/LearnMore/LearnMore/LearnMore";
import AppInfo from "./Pages/LearnMore/AppInfo/AppInfo";
import FAQ from "./Pages/LearnMore/FAQ";
import About from "./Pages/LearnMore/About";
import PrivacyPolicy from "./Pages/LearnMore/PrivacyPolicy";
import WasteInfo from "./Pages/WasteInfo/WasteInfo";


export default function App() {
  const [scanState, setScanState] = useState("idle");
  const [photo, setPhoto] = useState(null);
  const [rejectionReason, setRejectionReason] = useState(null)
  const [showIntro, setShowIntro] = useState(false);

  useEffect(() => {
    const seen = getCookie("seenIntro");

    if (!seen) {
      setShowIntro(true);
    }
  }, []);

  if (showIntro) {
    return <AppInfo setShowIntro={setShowIntro}/>;
  }

  return (
    <div className="app">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home setScanState={setScanState} setPhoto={setPhoto} setRejectionReason={setRejectionReason} />} />
        <Route path="/Learn_More" element={<LearnMore />} />
        <Route path="/App_Info" element={<AppInfo />} />
        <Route path="/Privacy_Policy" element={<PrivacyPolicy />} />
        <Route path="/FAQ" element={<FAQ />} />
        <Route path="/About" element={<About />} />
        <Route path="/Waste_Info" element={<WasteInfo scanState={scanState} setScanState={setScanState} photo={photo}  rejectionReason={rejectionReason}/>} />
      </Routes>
    </div>
  );
}



