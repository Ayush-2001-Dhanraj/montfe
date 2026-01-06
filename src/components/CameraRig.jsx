import { useFrame, useThree } from "@react-three/fiber";
import { useEffect } from "react";
import gsap from "gsap";
import { useSection } from "../state/useSection.jsx";

const CAMERA_POSES = [
  { pos: [0, 4, 8], look: [0, 2, 0] }, // Night
  { pos: [0, 2, 4], look: [0, 1.5, 0] }, // Night
  { pos: [1, 3.5, 6], look: [0, 0.8, 0] }, // Evening
  { pos: [0, 4, 8], look: [0, 2, 0] }, // Night
];

export default function CameraRig() {
  const { camera } = useThree();
  const { section } = useSection();

  useEffect(() => {
    camera.userData = { lx: 0, ly: 1.2, lz: 0 };
  }, []);

  useEffect(() => {
    const pose = CAMERA_POSES[section];

    gsap.to(camera.position, {
      x: pose.pos[0],
      y: pose.pos[1],
      z: pose.pos[2],
      duration: 2,
      ease: "power3.inOut",
    });

    // smooth lookAt (VERY IMPORTANT)
    gsap.to(camera.userData, {
      lx: pose.look[0],
      ly: pose.look[1],
      lz: pose.look[2],
      duration: 2,
      ease: "power3.inOut",
      onUpdate: () =>
        camera.lookAt(
          camera.userData.lx,
          camera.userData.ly,
          camera.userData.lz
        ),
    });
  }, [section]);

  useFrame(({ camera }) => {
    camera.position.y += Math.sin(Date.now() * 0.0005) * 0.0002;
    camera.position.z += Math.cos(Date.now() * 0.0005) * 0.002;
  });

  return null;
}
