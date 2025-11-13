"use client";
import React, { useRef, useState, useEffect } from "react";
import { Pause, Play } from 'lucide-react';

const cards = [
  {
    type: "image",
    src: "https://www.apple.com/v/airpods-pro/r/images/overview/highlights/highlights_noise_cancellation__cxd50c0etw4m_large.jpg",
    text: "An exceptional spatial listening experience, with high-definition, three-dimensional audio.",
    textPosition: "top-center",
  },
  {
    type: "image",
    src: "https://www.apple.com/v/airpods-pro/r/images/overview/highlights/highlights_heart_rate__emqj469iyfsm_large.jpg",
    text: "All-new heart rate sensing. Now you can track your heart rate and calories burned during workouts.",
    textPosition: "left-center",
  },
  {
    type: "image",
    src: "https://www.apple.com/v/airpods-pro/r/images/overview/highlights/highlights_acoustic__fiq4ppflft6q_large.jpg",
    text: "Redesigned from the inside out for a more secure fit and better acoustic performance.",
    textPosition: "top-right",
  },
  {
    type: "image",
    src: "https://www.apple.com/v/airpods-pro/r/images/overview/highlights/highlights_live_translation__ga7nep85dr6m_large.jpg",
    text: "Live Translation helps you communicate across languages. Available in select languages and regions.",
    textPosition: "top-center",
  },
  {
    type: "video",
    src: "https://www.apple.com/105/media/us/airpods-pro/2025/ab88f834-9c62-4bab-8cf8-f5e866987d6e/anim/highlights-hearing/large.mp4",
    text: "Hearing Aid capability now features automatic Conversation Boost and 67% more battery life in Transparency.",
    textPosition: "left-center",
  },
  {
    type: "image",
    src: "https://www.apple.com/v/airpods-pro/r/images/overview/highlights/highlights_noise_cancellation_hearing_aid__eni46zr12ogi_large.jpg",
    text: "Get up to 8 hours of listening time with Active Noise Cancellation on a single charge.",
    textPosition: "center-center",
  },
];

const HighlightsCarousel: React.FC = () => {
  const [current, setCurrent] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % cards.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [isPlaying]);

  useEffect(() => {
    videoRefs.current.forEach((video, i) => {
      if (!video) return;
      if (i === current && isPlaying) video.play().catch(() => {});
      else video.pause();
    });
  }, [current, isPlaying]);

  const handlePlayPause = () => setIsPlaying((prev) => !prev);
  const handleDotClick = (index: number) => setCurrent(index);

  return (
    <div className="relative w-full flex flex-col items-center justify-center select-none bg-gray-100 overflow-hidden">
      {/* Heading */}
      <h1 className="mt-6 text-xl md:mt-10 md:text-3xl md:text-start w-full px-4 md:pl-28 font-semibold text-black z-20 text-center md:text-start">
        Get the highlights.
      </h1>

      {/* Carousel Section */}
      <div className="relative w-full md:w-[1400px] h-[70vh] md:h-[calc(90vh-64px)] mt-4 md:mt-6 flex items-center justify-center overflow-visible px-2 md:px-0">
        {cards.map((card, index) => {
          const isActive = index === current;
          const isNext = index === (current + 1) % cards.length;
          const isPrev = index === (current - 1 + cards.length) % cards.length;
          return (
            <div
              key={index}
              className={`absolute w-[90%] md:w-[70%] h-[80%] rounded-2xl overflow-hidden transition-all duration-700 ease-[cubic-bezier(0.77,0,0.175,1)] transform-gpu shadow-xl ${
                isActive
                  ? "opacity-100 z-10 translate-x-0 scale-100"
                  : isNext
                    ? "opacity-60 z-0 translate-x-[40%] scale-90"
                    : isPrev
                      ? "opacity-60 z-0 -translate-x-[40%] scale-90"
                      : "opacity-0 z-0 translate-x-full scale-90"
              }`}
            >
              {card.type === "image" ? (
                <img
                  src={card.src}
                  alt=""
                  className="w-full h-full object-cover"
                />
              ) : (
                <video
                  ref={(el) => {
                    if (el) videoRefs.current[index] = el;
                  }}
                  src={card.src}
                  className="w-full h-full object-cover"
                  loop
                  muted
                  playsInline
                />
              )}
              {/* Text Overlay */}
              <div
                className={`absolute text-black text-sm md:text-lg lg:text-2xl font-medium px-4 md:px-6 max-w-[90%] md:max-w-[600px]
                ${
                  card.textPosition === "top-center"
                    ? "top-4 md:top-8 left-1/2 -translate-x-1/2 text-center"
                    : ""
                }
                ${
                  card.textPosition === "left-center"
                    ? "left-4 md:left-8 top-1/2 -translate-y-1/2 text-left"
                    : ""
                }
                ${
                  card.textPosition === "top-right"
                    ? "top-4 md:top-8 right-4 md:right-8 text-right"
                    : ""
                }
                ${
                  card.textPosition === "center-center"
                    ? "top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center"
                    : ""
                }`}
              >
                {card.text}
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom Controls */}
      <div className="flex items-center justify-center space-x-4 md:space-x-6 mt-4 md:mt-6 mb-6 md:mb-8 px-2">
        {/* Navigation Indicators */}
        <div className="flex space-x-2 md:space-x-3 bg-gray-200 px-3 py-1 md:px-4 md:py-2 rounded-full">
          {cards.map((_, index) => (
            <button
              key={index}
              onClick={() => handleDotClick(index)}
              className={`transition-all duration-300 text-lg md:text-2xl font-bold ${
                index === current
                  ? "text-black font-bold scale-110"
                  : "text-gray-400 hover:text-gray-600"
              }`}
            >
              {index === current ? "—" : "•"}
            </button>
          ))}
        </div>
        {/* Play / Pause Button */}
        <button
          onClick={handlePlayPause}
          className="bg-black/10 hover:bg-black/20 text-black rounded-full p-2 md:p-3 transition-all duration-300 backdrop-blur-md shadow-md"
        >
          {isPlaying ? (
            <Pause size={16} strokeWidth={2} className="md:size-5" />
          ) : (
            <Play size={16} strokeWidth={2} className="md:size-5" />
          )}
        </button>
      </div>
    </div>
  );
};

export default HighlightsCarousel;
