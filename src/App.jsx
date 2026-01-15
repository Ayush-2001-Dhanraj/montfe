import { Canvas } from "@react-three/fiber";
import { SectionProvider } from "./state/useSection.jsx";
import Scene from "./components/Scene";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import { useBackgroundSound } from "./hooks/useSound";
import soundFile from "./sounds/sound.mp3";
import SectionText from "./components/SectionText.jsx";

export default function App() {
  // useBackgroundSound(soundFile);

  return (
    <SectionProvider>
      <Header />
      <SectionText />
      <Canvas
        camera={{ fov: 22, position: [0, 2.5, 7] }}
        style={{ height: "100vh", width: "100vw" }}
      >
        <Scene />
      </Canvas>
      <Footer />
    </SectionProvider>
  );
}
