'use client';

import React, { useRef, useState } from "react";


const Airpods1: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);

  const handlePlayPause = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      video.play();
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  return (
    <div className="relative w-full h-[calc(100vh-64px)] overflow-hidden bg-black select-none">
      {/* Background Video */}
      <video
        ref={videoRef}
        className="absolute top-0 left-0 w-full h-full object-cover"
        autoPlay
        loop
        muted
        playsInline
        src="https://www.apple.com/105/media/us/airpods-pro/2025/7acffb13-4adb-40b1-9393-8f1c99bc6c90/anim/hero/large_2x.mp4"
      />

      {/* Play / Pause Button */}
      <button
        onClick={handlePlayPause}
        className="absolute top-6 right-6 bg-white/70 hover:bg-white text-black rounded-full p-3 transition-all duration-300 backdrop-blur-md shadow-lg"
      >
        {isPlaying ? (
          // Pause icon
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            fill="none"
            stroke="black"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="6" y="4" width="4" height="16" />
            <rect x="14" y="4" width="4" height="16" />
          </svg>
        ) : (
          // Play icon
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            fill="none"
            stroke="black"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polygon points="5 3 19 12 5 21 5 3" />
          </svg>
        )}
      </button>

      {/* Overlay Text */}
      <div className="absolute inset-0 flex justify-between items-end px-10 pb-10 text-black">
        {/* Bottom Left Text */}
        <div className="text-left space-y-2">
          <h1 className="text-2xl md:text-2xl font-semibold">AirPods Pro 3</h1>
          <p className="text-5xl md:text-6xl opacity-80">
            The world’s best in-ear
            <br /> Active Noise Cancellation.
            
          </p>
          <p>Up to 2x more than AirPods Pro 2.1</p>
        </div>

        {/* Bottom Right Text */}
        <div className="text-right flex flex-row items-center gap-4 w-44 bg-gray-200 py-3 px-12 justify-between rounded-full">
          <div className="text-lg md:text-lg font-semibold">$249</div>
          <div className="text-lg md:text-lg font-semibold bg-blue-500 text-white px-4 py-2 rounded-full">Buy</div>
        </div>
      </div>
      
    </div>
  );
};

export default Airpods1;
