import { useEffect, useRef } from "react";

export function useBackgroundSound(url) {
  const audioRef = useRef(null);

  useEffect(() => {
    const audio = new Audio(url);
    audio.loop = true;
    audio.volume = 0.5;
    audioRef.current = audio;

    // Play only after first user interaction
    const startAudio = () => {
      audio.play().catch(() => {
        // In case still blocked, ignore
      });
      window.removeEventListener("click", startAudio);
      window.removeEventListener("keydown", startAudio);
    };

    window.addEventListener("click", startAudio);
    window.addEventListener("keydown", startAudio);

    // Pause/resume on tab visibility
    const handleVisibility = () => {
      if (!audioRef.current) return;
      if (document.hidden) audioRef.current.pause();
      else audioRef.current.play().catch(() => {});
    };

    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      audio.pause();
      document.removeEventListener("visibilitychange", handleVisibility);
      window.removeEventListener("click", startAudio);
      window.removeEventListener("keydown", startAudio);
    };
  }, [url]);
}
