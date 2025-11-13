"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Play, Pause } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

interface HighlightCard {
  id: number;
  title: string;
  type: "image" | "video";
  media: string;
  caption: string;
}

const highlights: HighlightCard[] = [
  {
    id: 1,
    title: "Sleep score",
    type: "image",
    media: "https://www.apple.com/in/apple-watch-series-11/images/overview/highlights/highlights_sleep_score__dl1y2j6kkouq_large.jpg",
    caption: "Introducing sleep score — an easy way to track and help improve the quality of your zzz.",
  },
  {
    id: 2,
    title: "Battery",
    type: "image",
    media: "https://www.apple.com/v/apple-watch-series-11/b/images/overview/highlights/highlights_battery_endframe__d8dlmkib4qky_large.jpg",
    caption: "Up to 24 hours of battery life. Do the things you love for longer.",
  },
  {
    id: 3,
    title: "Display",
    type: "video",
    media: "https://www.apple.com/105/media/us/apple-watch-series-11/2025/cb7dae4b-d675-49db-8fe3-d4f635c1a345/anim/highlights-glass/large.mp4",
    caption: "A glass display that's 2x more scratch resistant than Series 10. Tough just got tougher.",
  },
  {
    id: 4,
    title: "Workout Buddy",
    type: "image",
    media: "https://www.apple.com/v/apple-watch-series-11/b/images/overview/highlights/highlights_workout_startframe__d0nn3fwjwf2a_large.jpg",
    caption: "Boost your fitness with personalised audible motivation in real time. Smart.",
  },
  {
    id: 5,
    title: "5G cellular",
    type: "image",
    media: "https://www.apple.com/in/apple-watch-series-11/images/overview/highlights/highlights_5g__bvrxbjoke2c2_large.jpg",
    caption: "Now with 5G for faster performance on the go. Waiting is so yesterday.",
  },
];

export default function WatchHighlights() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate section header on scroll
      gsap.fromTo(
        ".highlights-header",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            end: "top 50%",
            scrub: 1,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Scroll to card and animate when index changes
  useEffect(() => {
    if (carouselRef.current && cardRefs.current[currentIndex]) {
      const card = cardRefs.current[currentIndex];
      const cardRect = card!.getBoundingClientRect();
      const containerRect = carouselRef.current.getBoundingClientRect();
      const scrollLeft = carouselRef.current.scrollLeft;
      const targetScroll = scrollLeft + (cardRect.left - containerRect.left) - 24;

      carouselRef.current.scrollTo({
        left: targetScroll,
        behavior: "smooth",
      });

      // Animate text and media for the current card
      const textEl = card!.querySelector('.card-text');
      const mediaEl = card!.querySelector('.card-media');

      const tl = gsap.timeline();

      // Animate text from left
      tl.fromTo(
        textEl,
        { opacity: 0, x: -100 },
        { opacity: 1, x: 0, duration: 0.8, ease: "power3.out" }
      );

      // Animate media from right
      tl.fromTo(
        mediaEl,
        { opacity: 0, x: 100 },
        { opacity: 1, x: 0, duration: 0.8, ease: "power3.out" },
        "-=0.6"
      );
    }

    // Handle video playback
    videoRefs.current.forEach((video, index) => {
      if (video) {
        if (index === currentIndex && isPlaying) {
          video.play();
        } else {
          video.pause();
          video.currentTime = 0;
        }
      }
    });
  }, [currentIndex, isPlaying]);

  const handlePrevious = () => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : highlights.length - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev < highlights.length - 1 ? prev + 1 : 0));
  };

  const handleDotClick = (index: number) => {
    setCurrentIndex(index);
  };

  const togglePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-white py-16 sm:py-20 lg:py-24 overflow-hidden"
    >
      <div className="mx-auto  sm:px-8 lg:px-12">
        {/* Header */}
        <header className="mb-12 sm:mb-16 lg:mb-20">
          <h2 className="highlights-header text-4xl sm:text-5xl lg:text-6xl font-semibold text-gray-900">
            Get the highlights.
          </h2>
        </header>

        {/* Carousel Container */}
        <div className="relative">
          {/* Cards Scroll Container */}
          <div
            ref={carouselRef}
            className="flex gap-6 overflow-x-auto scrollbar-hide scroll-smooth pb-4"
          >
            {highlights.map((card, index) => (
              <div
                key={card.id}
                ref={(el) => {
                  cardRefs.current[index] = el;
                }}
                className="shrink-0 w-[85vw] sm:w-[70vw] md:w-[60vw] lg:w-[50vw] xl:w-[50vw]"
              >
                <div className="relative bg-gray-100 rounded-3xl overflow-hidden h-[500px] sm:h-[550px] lg:h-[600px]">
                  {/* Media Container - Animated from Right */}
                  <div className="card-media absolute inset-0">
                    {card.type === "image" ? (
                      <Image
                        src={card.media}
                        alt={card.title}
                        fill
                        className="object-cover"
                        unoptimized
                      />
                    ) : (
                      <video
                        ref={(el) => {
                          videoRefs.current[index] = el;
                        }}
                        className="w-full h-full object-cover"
                        muted
                        loop
                        playsInline
                        preload="metadata"
                      >
                        <source src={card.media} type="video/mp4" />
                      </video>
                    )}
                  </div>

                  {/* Text Caption - Animated from Left */}
                  <div className="absolute inset-0 flex items-start justify-start p-8 sm:p-10 lg:p-12 pointer-events-none">
                    <p className="card-text text-xl sm:text-2xl lg:text-2xl font-semibold text-gray-900 max-w-lg leading-tight">
                      {card.caption}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={handlePrevious}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 sm:w-14 sm:h-14 bg-white/90 hover:bg-white rounded-full flex items-center justify-center shadow-lg transition-all z-10 hover:scale-110"
            aria-label="Previous slide"
          >
            <ChevronLeft className="w-6 h-6 sm:w-7 sm:h-7 text-gray-900" />
          </button>
          <button
            onClick={handleNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 sm:w-14 sm:h-14 bg-white/90 hover:bg-white rounded-full flex items-center justify-center shadow-lg transition-all z-10 hover:scale-110"
            aria-label="Next slide"
          >
            <ChevronRight className="w-6 h-6 sm:w-7 sm:h-7 text-gray-900" />
          </button>

          {/* Controls - Play/Pause and Dots */}
          <div className="flex items-center justify-center gap-6 mt-8 sm:mt-10">
            {/* Play/Pause Button */}
            <button
              onClick={togglePlayPause}
              className="w-12 h-12 bg-gray-200 hover:bg-gray-300 rounded-full flex items-center justify-center transition-colors"
              aria-label={isPlaying ? "Pause" : "Play"}
            >
              {isPlaying ? (
                <Pause className="w-5 h-5 text-gray-900" fill="currentColor" />
              ) : (
                <Play className="w-5 h-5 text-gray-900 ml-0.5" fill="currentColor" />
              )}
            </button>

            {/* Dot Navigation */}
            <div className="flex items-center gap-2">
              {highlights.map((_, index) => (
                <button
                  key={index}
                  onClick={() => handleDotClick(index)}
                  className="group relative"
                  aria-label={`Go to slide ${index + 1}`}
                >
                  <div
                    className={`h-2 rounded-full transition-all duration-300 ${
                      index === currentIndex
                        ? "bg-gray-900 w-8"
                        : "w-2 bg-gray-400 hover:bg-gray-600"
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  );
}
