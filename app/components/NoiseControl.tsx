"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { Play, Pause } from "lucide-react";

export default function NoiseControl() {
  const containerRef = useRef(null);
  const textRef = useRef(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Fade in text animation
      gsap.fromTo(
        textRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 1.5, delay: 0.5, ease: "power3.out" }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  // Toggle video play/pause
  const handleToggle = () => {
    const video = videoRef.current;
    if (!video) return;

    if (isPlaying) {
      video.pause();
    } else {
      video.play();
    }

    setIsPlaying(!isPlaying);
  };

  return (
    <section
      ref={containerRef}
      className="relative flex items-center justify-center h-[1800px] w-full mx-auto overflow-hidden text-black"
    >
      {/* Background video */}
      <video
        ref={videoRef}
        className="absolute top-1/2 left-1/2 min-w-full min-h-full transform -translate-x-1/2 -translate-y-1/2 object-cover"
        src="https://www.apple.com/105/media/us/airpods-pro/2025/7acffb13-4adb-40b1-9393-8f1c99bc6c90/anim/noise-control/large.webm"
        autoPlay
        muted
        loop
        playsInline
      />

      {/* Text overlay */}
      <div
        ref={textRef}
        className="relative z-10 text-center leading-tight space-y-2 px-4 font-semibold"
      >
        <p className="text-xl md:text-2xl">Intelligent noise control</p>
        <p className="text-4xl md:text-6xl">The best thing</p>
        <p className="text-4xl md:text-6xl">you’ve never</p>
        <p className="text-4xl md:text-6xl">heard.</p>
      </div>

      {/* Optional overlay (remove bg tint if not needed) */}
      <div className="absolute inset-0 z-0" />

      {/* Play/Pause Button */}
      <button
        onClick={handleToggle}
        className="absolute bottom-6 right-6 z-20 bg-white/20 hover:bg-white/30 backdrop-blur-md p-3 rounded-full transition-colors duration-200"
        aria-label={isPlaying ? "Pause video" : "Play video"}
      >
        {isPlaying ? (
          <Pause className="w-6 h-6 text-white" />
        ) : (
          <Play className="w-6 h-6 text-white" />
        )}
      </button>
    </section>
  );
}
