import { Canvas } from "@react-three/fiber";
import { SectionProvider, useSection } from "./state/useSection.jsx";
import Scene from "./components/Scene";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import { useBackgroundSound } from "./hooks/useSound";
import soundFile from "./sounds/sound.mp3";
import SectionText from "./components/SectionText.jsx";
import AuthModal from "./components/AuthModal.jsx";
import { useState } from "react";

export default function App() {
  useBackgroundSound(soundFile);

  const [openModal, setOpenModal] = useState(false);

  const handleModelToggle = () => {
    setOpenModal(!openModal);
  };

  return (
    <SectionProvider>
      <Header onOpenModal={handleModelToggle} />
      <SectionText />
      <Canvas
        camera={{ fov: 22, position: [0, 2.5, 7] }}
        style={{ height: "100vh", width: "100vw" }}
      >
        <Scene />
      </Canvas>
      <Footer />
      <AuthModal open={openModal} onClose={handleModelToggle} />
    </SectionProvider>
  );
}
