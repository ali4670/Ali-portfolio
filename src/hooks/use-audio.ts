import { useEffect, useRef } from "react";
import { Howl } from "howler";

const SOUNDS = {
  click: "https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3", // Sharp UI click
  woosh: "https://assets.mixkit.co/active_storage/sfx/2571/2571-preview.mp3", // Soft transition
  break: "https://assets.mixkit.co/active_storage/sfx/2580/2580-preview.mp3", // Glass shatter
};

export function useAudio() {
  const soundsRef = useRef<Record<string, Howl>>({});

  useEffect(() => {
    // Preload sounds
    Object.entries(SOUNDS).forEach(([key, url]) => {
      soundsRef.current[key] = new Howl({
        src: [url],
        volume: 0.2,
      });
    });

    return () => {
      Object.values(soundsRef.current).forEach((sound) => sound.unload());
    };
  }, []);

  const play = (name: keyof typeof SOUNDS) => {
    if (soundsRef.current[name]) {
      soundsRef.current[name].play();
    }
  };

  return { play };
}
