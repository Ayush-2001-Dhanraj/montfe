import { Stars } from "@react-three/drei";
import { useSection } from "../state/useSection";

export default function NightStars() {
  const { section } = useSection();
  if (section !== 3) return null;

  return (
    <Stars
      radius={80} // 🔥 MUCH closer
      depth={30}
      count={2500}
      factor={3}
      saturation={0}
      fade
      speed={0.4}
    />
  );
}
