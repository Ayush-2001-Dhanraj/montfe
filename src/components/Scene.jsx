import { useRef, useEffect } from "react";
import gsap from "gsap";
import { useSection } from "../state/useSection";
import { Environment } from "@react-three/drei";
import CameraRig from "./CameraRig";
import Mountain from "./Mountain";
import Clouds from "./Clouds";
import NightStars from "./NightStars";
import { Float, Sparkles } from "@react-three/drei";
import * as THREE from "three";

const ATMOSPHERE = [
  { color: "#f8d1a4ff", fog: "#ffe3c2", intensity: 0.6 },
  { color: "#ffffff", fog: "#dfe9f3", intensity: 0.9 },
  { color: "#ff9c6e", fog: "#2a1a1f", intensity: 0.7 },
  { color: "#8899ff", fog: "#05060a", intensity: 0.3 },
];

export default function Scene() {
  const { section } = useSection();
  const lightRef = useRef();
  const fogRef = useRef();

  useEffect(() => {
    const a = ATMOSPHERE[section];

    gsap.to(lightRef.current.color, {
      r: new THREE.Color(a.color).r,
      g: new THREE.Color(a.color).g,
      b: new THREE.Color(a.color).b,
      duration: 2,
      ease: "power2.inOut",
    });

    gsap.to(fogRef.current.color, {
      r: section === 3 ? 0.04 : 0.84,
      g: section === 3 ? 0.06 : 0.88,
      b: section === 3 ? 0.1 : 0.75,
      duration: 3,
    });

    gsap.to(fogRef.current, {
      near: section === 3 ? 10 : 6,
      far: section === 3 ? 32 : 16,
      duration: 3,
    });
  }, [section]);

  return (
    <>
      <ambientLight intensity={0.25} />
      <directionalLight ref={lightRef} position={[3, 8, 5]} castShadow />
      <fog ref={fogRef} attach="fog" args={["#ffffff", 6, 14]} />

      <Environment preset="sunset" />

      <Float speed={0.3} floatIntensity={0.6}>
        <Sparkles
          count={40}
          size={2}
          color="#ffffff"
          opacity={0.15}
          scale={[20, 10, 20]}
        />
      </Float>

      <CameraRig />
      <Mountain />
      <Clouds />
      <NightStars />
    </>
  );
}
