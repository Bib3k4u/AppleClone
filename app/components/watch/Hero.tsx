"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { Play, Pause } from "lucide-react";

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const textRef = useRef<HTMLDivElement>(null);
  const detailRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate the text elements on load
      gsap.fromTo(
        textRef.current,
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 1.2, ease: "power3.out", delay: 0.3 }
      );

      gsap.fromTo(
        detailRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1, ease: "power3.out", delay: 0.8 }
      );
    });

    // Auto-play video
    if (videoRef.current) {
      videoRef.current.play().catch(() => {
        // Autoplay was prevented, set playing state to false
        setIsPlaying(false);
      });
    }

    return () => ctx.revert();
  }, []);

  const handlePlayPause = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <section className="relative w-full h-[calc(100vh-56px)] md:h-[calc(100vh-64px)] bg-black overflow-hidden">
      {/* Video Background with Fallback Image */}
      <div className="absolute inset-0 w-full h-full">
        {/* Gradient Scrim Overlay */}
        <div className="absolute inset-0 bg-linear-to-b from-black/30 via-transparent to-black/70 z-10"></div>
        
        {/* Video Element */}
        <video
          ref={videoRef}
          className="w-full h-full object-cover"
          muted
          loop
          playsInline
          preload="auto"
          poster="https://www.apple.com/v/apple-watch-series-10/b/images/overview/welcome/hero__d4bput78wzu6_large.jpg"
        >
          <source
            src="https://www.apple.com/105/media/ww/apple-watch-series-11/2025/ff7157de-c561-48f6-8427-90c1ce5498d1/anim/hero/large.mp4"
            type="video/mp4"
          />
        </video>
      </div>

      {/* Content Container - Bottom Layout */}
      <div className="relative z-20 w-full h-full flex items-end">
        <div className="w-full max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12 pb-12 sm:pb-16 lg:pb-20">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 lg:gap-12">
            
            {/* Left Side - Text Content */}
            <div ref={textRef} className="flex-1 max-w-3xl">
              <h1 className="text-xs sm:text-sm font-semibold tracking-[0.2em] text-gray-300 mb-3 sm:mb-4 uppercase">
                Apple Watch Series 11
              </h1>
              <p className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold text-white leading-[1.05] mb-6 sm:mb-8">
                The ultimate watch<br />for a healthy life.
              </p>
            </div>

            {/* Right Side - Pricing and CTA */}
            <div ref={detailRef} className="flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end gap-4 sm:gap-6 lg:gap-5">
              <p className="text-xl sm:text-2xl lg:text-2xl text-gray-200 font-normal whitespace-nowrap">
                From ₹46900.00<span className="text-sm">*</span>
              </p>
              <a
                href="#"
                className="inline-flex items-center justify-center px-6 py-3 sm:px-7 sm:py-3 lg:px-8 lg:py-3.5 bg-blue-600 hover:bg-blue-700 text-white text-base sm:text-lg font-medium rounded-full transition-all duration-300 ease-in-out transform hover:scale-105 whitespace-nowrap"
              >
                Buy
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Play/Pause Button */}
      <button
        onClick={handlePlayPause}
        className="absolute bottom-8 right-8 z-30 w-12 h-12 sm:w-14 sm:h-14 bg-black/50 hover:bg-black/70 backdrop-blur-sm rounded-full flex items-center justify-center transition-all duration-300 ease-in-out border border-white/20 hover:border-white/40 group"
        aria-label={isPlaying ? "Pause animation" : "Play animation"}
      >
        {isPlaying ? (
          <Pause className="w-5 h-5 sm:w-6 sm:h-6 text-white group-hover:scale-110 transition-transform" />
        ) : (
          <Play className="w-5 h-5 sm:w-6 sm:h-6 text-white group-hover:scale-110 transition-transform ml-0.5" />
        )}
      </button>

      {/* Bottom Gradient for better text visibility */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-linear-to-t from-black to-transparent z-10"></div>
    </section>
  );
}
