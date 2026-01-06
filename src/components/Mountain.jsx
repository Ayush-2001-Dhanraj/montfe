import { useGLTF } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef, useEffect, useMemo } from "react";
import { useSection } from "../state/useSection";
import * as THREE from "three";
import gsap from "gsap";

const SECTIONS = [
  { color: "#fff", emissive: 0.01 }, // warm
  { color: "#474747", emissive: 0.04 }, // green
  { color: "#5b5a5a", emissive: 0.03 }, // rock
  { color: "#1b1b1b", emissive: 0.01 }, // dark
];

export default function Mountain() {
  const groupRef = useRef();
  const { section } = useSection();
  const materialRef = useRef();

  const { scene } = useGLTF("/models/hill2.glb");

  useEffect(() => {
    let sharedMaterial = null;

    scene.traverse((child) => {
      if (child.isMesh) {
        if (!sharedMaterial) {
          const baseMat = child.material;

          sharedMaterial = new THREE.MeshStandardMaterial({
            map: baseMat.map || null,
            color: baseMat.color?.clone() || new THREE.Color(1, 1, 1),
            roughness: 0.9,
            metalness: 0.0,
            emissive: new THREE.Color(0, 0, 0),
          });

          materialRef.current = sharedMaterial;
        }

        child.material = sharedMaterial;
        child.receiveShadow = true;
      }
    });
  }, [scene]);

  useEffect(() => {
    if (!materialRef.current) return;

    gsap.killTweensOf(materialRef.current.color);
    gsap.killTweensOf(materialRef.current.emissive);

    const target = SECTIONS[section];
    const c = new THREE.Color(target.color);

    gsap.to(materialRef.current.color, {
      r: c.r,
      g: c.g,
      b: c.b,
      duration: 2,
      ease: "power2.inOut",
    });

    gsap.to(materialRef.current.emissive, {
      r: target.emissive,
      g: target.emissive,
      b: target.emissive,
      duration: 2,
      ease: "power2.inOut",
    });
  }, [section]);

  useFrame(() => {
    if (!groupRef.current) return;

    const targetRotation = section * 0.25;
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      targetRotation,
      0.03
    );
  });

  return (
    <group
      ref={groupRef}
      scale={1.5}
      position={[0, -0.5, 0]}
      rotation={[0, 0, 0]}
    >
      <primitive object={scene} />
    </group>
  );
}

useGLTF.preload("/models/hill2.glb");
