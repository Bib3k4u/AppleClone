"use client";
import React, { useRef, useState, useEffect } from "react";
import { ChevronUp, ChevronDown, X, Plus, Minus } from 'lucide-react';
import { gsap } from "gsap";

const navigators = [
  {
    id: 1,
    title: "Sound Quality",
    description: "Sound quality. A new multiport acoustic architecture for deeper bass, a wider soundstage so you hear every note, and stunningly vivid vocal clarity.",
    img: "https://www.apple.com/v/airpods-pro/r/images/overview/product-viewer/closer_look_acoustic_a__dz4nc2yr9aqa_medium_2x.jpg",
  },
  {
    id: 2,
    title: "Fit and Feel",
    description: "Fit and feel. The ear tips are now rotated inward for a more secure fit, and a new layer of foam-infused microspheres increases noise cancellation.",
    img: "https://www.apple.com/v/airpods-pro/r/images/overview/product-viewer/closer_look_case__bjx2hp0oo16u_large.jpg",
  },
  {
    id: 3,
    title: "Battery Life",
    description: "Battery life. Up to 6 hours of listening time with Active Noise Cancellation on a single charge, and up to 30 hours with the MagSafe Charging Case.",
    img: "https://www.apple.com/v/airpods-pro/r/images/overview/highlights/highlights_noise_cancellation_hearing_aid__eni46zr12ogi_large.jpg",
  },
  {
    id: 4,
    title: "Transparency Mode",
    description: "Transparency mode. Automatically reduces loud environmental noise, like sirens or construction, while letting you hear the world around you.",
    img: "https://www.apple.com/v/airpods-pro/r/images/overview/highlights/highlights_live_translation__ga7nep85dr6m_large.jpg",
  },
  {
    id: 5,
    title: "Sweat and Water Resistant",
    description: "Sweat and water resistant. AirPods Pro are rated IP54 for sweat and water resistance, making them ideal for workouts and outdoor activities.",
    img: "https://www.apple.com/v/airpods-pro/r/images/overview/highlights/highlights_heart_rate__emqj469iyfsm_large.jpg",
  },
  {
    id: 6,
    title: "Live Listen",
    description: "Live Listen. Use your iPhone to amplify conversations in noisy environments, making it easier to hear what's being said.",
    img: "https://www.apple.com/v/airpods-pro/r/images/overview/highlights/highlights_acoustic__fiq4ppflft6q_large.jpg",
  },
  {
    id: 7,
    title: "Adaptive Audio",
    description: "Adaptive Audio. Dynamically blends Transparency mode and Active Noise Cancellation to tailor the noise control experience to your environment.",
    img: "https://www.apple.com/v/airpods-pro/r/images/overview/highlights/highlights_noise_cancellation__cxd50c0etw4m_large.jpg",
  },
];

const CloserCarousel: React.FC = () => {
  const [current, setCurrent] = useState(0);
  const [openAccordion, setOpenAccordion] = useState<number | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const accordionRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Initialize accordion refs
  useEffect(() => {
    accordionRefs.current = accordionRefs.current.slice(0, navigators.length);
  }, []);

  useEffect(() => {
    if (current === 0 && videoRef.current) {
      videoRef.current.play().catch(() => {});
    }
  }, [current]);

  const animateImageTransition = (direction: "in" | "out") => {
    if (!imgRef.current) return;
    gsap.killTweensOf(imgRef.current);
    if (direction === "out") {
      gsap.to(imgRef.current, {
        x: "-100%",
        opacity: 0,
        duration: 0.3,
        ease: "power2.in",
      });
    } else {
      gsap.fromTo(
        imgRef.current,
        { x: "100%", opacity: 0 },
        { x: "0%", opacity: 1, duration: 0.5, ease: "power2.out" }
      );
    }
  };

  const animateAccordion = (id: number, shouldOpen: boolean) => {
    const accordion = accordionRefs.current[id - 1];
    if (!accordion) return;

    if (shouldOpen) {
      // Make sure display is block before animating
      accordion.style.display = 'block';
      // Force reflow to ensure height can be read
      void accordion.offsetHeight;
      // Animate height
      gsap.fromTo(
        accordion,
        { height: 0, opacity: 0 },
        {
          height: accordion.scrollHeight,
          opacity: 1,
          duration: 0.3,
          ease: "power2.out"
        }
      );
    } else {
      gsap.to(accordion, {
        height: 0,
        opacity: 0,
        duration: 0.3,
        ease: "power2.in",
        onComplete: () => {
          accordion.style.display = 'none';
        }
      });
    }
  };

  const closeAllAccordions = () => {
    if (openAccordion !== null) {
      animateAccordion(openAccordion, false);
      setOpenAccordion(null);
    }
  };

  const handleNavigatorClick = (id: number) => {
    if (current !== 0) {
      animateImageTransition("out");
      setTimeout(() => {
        setCurrent(id);
        closeAllAccordions();
        setOpenAccordion(id);
        animateAccordion(id, true);
        animateImageTransition("in");
      }, 300);
    } else {
      setCurrent(id);
      closeAllAccordions();
      setOpenAccordion(id);
      animateAccordion(id, true);
    }
  };

  const handleClose = () => {
    animateImageTransition("out");
    setTimeout(() => {
      setCurrent(0);
      closeAllAccordions();
      if (videoRef.current) {
        videoRef.current.play().catch(() => {});
      }
    }, 300);
  };

  const handleScroll = (direction: "up" | "down") => {
    animateImageTransition("out");
    setTimeout(() => {
      if (direction === "up" && current > 0) {
        const newCurrent = current - 1;
        setCurrent(newCurrent);
        closeAllAccordions();
        if (newCurrent !== 0) {
          setOpenAccordion(newCurrent);
          animateAccordion(newCurrent, true);
        }
      } else if (direction === "down" && current < navigators[navigators.length - 1].id) {
        const newCurrent = current + 1;
        setCurrent(newCurrent);
        closeAllAccordions();
        setOpenAccordion(newCurrent);
        animateAccordion(newCurrent, true);
      }
      animateImageTransition("in");
    }, 300);
  };

  const toggleAccordion = (id: number, e: React.MouseEvent) => {
    e.stopPropagation();
    if (openAccordion === id) {
      animateAccordion(id, false);
      setOpenAccordion(null);
    } else {
      closeAllAccordions();
      setOpenAccordion(id);
      animateAccordion(id, true);
    }
  };

  return (
    <div>
      {/* Title */}
      <h1 className="text-3xl md:text-4xl font-bold text-black mt-8 text-center">
        Take a closer look.
      </h1>

      {/* Carousel Container */}
      <div className="relative w-full max-w-7xl mx-auto h-[80vh] flex items-center justify-start rounded-2xl overflow-hidden my-10 bg-white">
        {/* Close Button (only visible if not on the first card) */}
        {current !== 0 && (
          <button
            onClick={handleClose}
            className="absolute top-4 right-4 z-50 bg-black/10 hover:bg-black/20 rounded-full p-2 transition-all"
          >
            <X size={24} color="black" />
          </button>
        )}

        {/* Background Media (Video or Image) */}
        <div className="absolute inset-0 w-full h-full">
          {current === 0 ? (
            <video
              ref={videoRef}
              src="https://www.apple.com/105/media/us/airpods-pro/2025/7acffb13-4adb-40b1-9393-8f1c99bc6c90/anim/initial/large.mp4"
              className="w-full h-full object-cover"
              autoPlay
              loop
              muted
              playsInline
            />
          ) : (
            <img
              ref={imgRef}
              src={navigators.find(nav => nav.id === current)?.img}
              alt={navigators.find(nav => nav.id === current)?.title}
              className="w-full h-full object-cover"
            />
          )}
        </div>

        {/* Content: Arrows and Navigators Grouped on the Left */}
        <div className="relative z-20 w-full h-full flex items-center justify-start p-8">
          {/* Arrows Column */}
          <div className="flex flex-col items-center space-y-2 mr-4">
            <button
              onClick={() => handleScroll("up")}
              disabled={current === 0}
              className={`p-2 rounded-full ${current === 0 ? "opacity-30" : "bg-black/10 hover:bg-black/20"}`}
            >
              <ChevronUp size={24} color="black" />
            </button>
            <button
              onClick={() => handleScroll("down")}
              disabled={current === navigators[navigators.length - 1].id}
              className={`p-2 rounded-full ${
                current === navigators[navigators.length - 1].id ? "opacity-30" : "bg-black/10 hover:bg-black/20"
              }`}
            >
              <ChevronDown size={24} color="black" />
            </button>
          </div>

          {/* Navigators (Accordion) Column */}
          <div className="flex flex-col space-y-2">
            {navigators.map((navigator, index) => (
              <div key={navigator.id} className="w-64">
                <button
                  onClick={() => handleNavigatorClick(navigator.id)}
                  className={`w-full p-3 rounded-full bg-gray-200 transition-all text-left text-black flex justify-between items-center ${
                    current === navigator.id ? "bg-gray-200" : "bg-gray-100 hover:bg-gray-200"
                  }`}
                >
                  <span className="font-medium">{navigator.title}</span>
                  {current === navigator.id && (
                    openAccordion === navigator.id ? (
                      <Minus
                        size={16}
                        color="black"
                        onClick={(e) => toggleAccordion(navigator.id, e)}
                      />
                    ) : (
                      <Plus
                        size={16}
                        color="black"
                        onClick={(e) => toggleAccordion(navigator.id, e)}
                      />
                    )
                  )}
                </button>
                <div
                  ref={el => {
                    if (el) accordionRefs.current[index] = el;
                    if (el && openAccordion === navigator.id) {
                      el.style.display = 'block';
                    } else if (el) {
                      el.style.display = 'none';
                    }
                  }}
                  className="overflow-hidden"
                  style={{ height: 0 }}
                >
                  <div className="p-3 mt-2 bg-transparent backdrop-blur-2xl text-black text-sm rounded-lg">
                    {navigator.description}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CloserCarousel;
