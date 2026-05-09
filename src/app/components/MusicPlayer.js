"use client";

import { useRef, useState, useEffect, useCallback } from "react";

// ===================================
// 🎵 MUSIC PLAYER — Background audio with mute/unmute
// ===================================

export default function MusicPlayer() {
  const audioRef = useRef(null);
  const [isMuted, setIsMuted] = useState(true);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0;
    audio.loop = true;

    const handleCanPlay = () => setIsLoaded(true);
    audio.addEventListener("canplaythrough", handleCanPlay);

    return () => {
      audio.removeEventListener("canplaythrough", handleCanPlay);
    };
  }, []);

  // Smooth volume fade
  const fadeVolume = useCallback((audio, targetVolume, duration = 1000) => {
    const steps = 20;
    const stepTime = duration / steps;
    const currentVolume = audio.volume;
    const volumeStep = (targetVolume - currentVolume) / steps;
    let step = 0;

    const interval = setInterval(() => {
      step++;
      const newVolume = Math.max(0, Math.min(1, currentVolume + volumeStep * step));
      audio.volume = newVolume;
      if (step >= steps) {
        clearInterval(interval);
        audio.volume = targetVolume;
      }
    }, stepTime);
  }, []);

  const toggleMute = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isMuted) {
      audio.play().then(() => {
        fadeVolume(audio, 0.3, 1500);
      }).catch(() => {
        // Autoplay blocked — user interaction will try again
      });
      setIsMuted(false);
    } else {
      fadeVolume(audio, 0, 800);
      setTimeout(() => {
        audio.pause();
      }, 850);
      setIsMuted(true);
    }
  }, [isMuted, fadeVolume]);

  return (
    <>
      {/* 
        REPLACE: Change the audio source below to your own MP3 file.
        Put your MP3 in the /public/music/ folder and update the src path.
      */}
      <audio
        ref={audioRef}
        src="/music/background.mp3"
        preload="auto"
      />

      <button
        onClick={toggleMute}
        className="music-btn"
        aria-label={isMuted ? "Unmute background music" : "Mute background music"}
        title={isMuted ? "Play Music" : "Mute Music"}
      >
        {isMuted ? (
          // Muted icon
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
            <line x1="23" y1="9" x2="17" y2="15" />
            <line x1="17" y1="9" x2="23" y2="15" />
          </svg>
        ) : (
          // Playing icon
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
            <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
            <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
          </svg>
        )}
      </button>
    </>
  );
}
