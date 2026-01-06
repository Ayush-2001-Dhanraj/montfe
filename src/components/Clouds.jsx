import { Cloud } from "@react-three/drei";
import { useSection } from "../state/useSection";
import { useEffect, useRef } from "react";
import gsap from "gsap";

const CLOUD_CONFIG = [
  { opacity: 0.45, y: 1.2 }, // Morning
  { opacity: 0.3, y: 2.5 }, // Afternoon
  { opacity: 0.65, y: 0.8 }, // Evening
  { opacity: 0.85, y: 0.4 }, // Night
];

export default function Clouds() {
  const { section } = useSection();
  const clouds = useRef([]);

  useEffect(() => {
    const cfg = CLOUD_CONFIG[section];

    clouds.current.forEach((cloud) => {
      if (!cloud) return;

      gsap.to(cloud.position, {
        y: cfg.y,
        duration: 2.5,
        ease: "power3.inOut",
      });

      gsap.to(cloud, {
        opacity: cfg.opacity,
        duration: 2.5,
        ease: "power3.inOut",
      });
    });
  }, [section]);

  return (
    <>
      {[...Array(6)].map((_, i) => (
        <Cloud
          key={i}
          ref={(el) => (clouds.current[i] = el)}
          position={[(i - 3) * 2.5, 1, -2 - i]}
          speed={0.12}
          depth={1.5}
          opacity={0.4}
          segments={20}
        />
      ))}
    </>
  );
}
