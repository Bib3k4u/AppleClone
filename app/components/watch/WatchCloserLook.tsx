"use client";
import React, { useRef, useState, useEffect } from "react";
import { ChevronUp, ChevronDown, X, Plus, Minus } from 'lucide-react';
import { gsap } from "gsap";

const navigators = [
  {
    id: 1,
    title: "Finishes",
    description: "Finishes. Choose from seven stunning finishes — including new Space Grey aluminium. Apple Watch Series 11 shown in Slate titanium.",
    img: "https://www.apple.com/v/apple-watch-series-11/b/images/overview/product-viewer/product_finishes_titanium_slate__fz9rx562j0qe_large.jpg",
    type: "image" as const,
  },
  {
    id: 2,
    title: "Sleek design",
    description: "Sleek design. Series 11 is our thinnest Apple Watch, comfortable to wear around the clock — even when you're sleeping, so it can help track your vitals.",
    video: "https://www.apple.com/105/media/us/apple-watch-series-11/2025/cb7dae4b-d675-49db-8fe3-d4f635c1a345/anim/sleek-design/large.mp4",
    img: "https://www.apple.com/v/apple-watch-series-11/b/images/overview/product-viewer/product_design_endframe__d7wjctwjpbo2_large.jpg",
    type: "video" as const,
  },
  {
    id: 3,
    title: "Longer battery life",
    description: "Longer battery life. Get big-time battery life with up to 24 hours of normal use on a full charge. And up to 8 hours with just 15 minutes of charging.",
    img: "https://www.apple.com/v/apple-watch-series-11/b/images/overview/product-viewer/product_battery__fhmgm5ba3omm_large.jpg",
    type: "image" as const,
  },
  {
    id: 4,
    title: "Advanced sensors",
    description: "Advanced sensors. Apple Watch Series 11 uses innovative sensors — including two heart sensors and wrist temperature sensing — to stay on the pulse of your health.",
    img: "https://www.apple.com/v/apple-watch-series-11/b/images/overview/product-viewer/product_sensors__j8r1adunvqai_large.jpg",
    type: "image" as const,
  },
  {
    id: 5,
    title: "Durable Ion-X display",
    description: "Durable Ion-X display. With the toughest glass in the industry, the display on Series 11 is 2x more scratch resistant than Series 10 — ready for whatever the day brings.",
    video: "https://www.apple.com/105/media/us/apple-watch-series-11/2025/cb7dae4b-d675-49db-8fe3-d4f635c1a345/anim/durable-display/large.mp4",
    img: "https://www.apple.com/v/apple-watch-series-11/b/images/overview/product-viewer/product_display_endframe__baw4nxfmflbm_large.jpg",
    type: "video" as const,
  },
  {
    id: 6,
    title: "Water and dust resistance",
    description: "Water and dust resistance. Apple Watch Series 11 is rated WR 50M and IP6X — perfect in the pool or ocean down to 6 metres and fully protected against dust.",
    video: "https://www.apple.com/105/media/in/apple-watch-series-11/2025/cb7dae4b-d675-49db-8fe3-d4f635c1a345/anim/water-resistance/large.mp4",
    img: "https://www.apple.com/in/apple-watch-series-11/images/overview/product-viewer/product_resistance_endframe__fth01yg8bcqe_large.jpg",
    type: "video" as const,
  },
  {
    id: 7,
    title: "Personalisation",
    description: "Personalisation. Your watch, your way — express yourself with dozens of faces and a wide range of straps in different colours, styles and materials.",
    img: "https://www.apple.com/in/apple-watch-series-11/images/overview/product-viewer/product_personalization__c4ou1zbikksy_large.jpg",
    type: "image" as const,
  },
];

const WatchCloserLook: React.FC = () => {
  const [current, setCurrent] = useState(0);
  const [openAccordion, setOpenAccordion] = useState<number | null>(null);
  const mainVideoRef = useRef<HTMLVideoElement>(null);
  const featureVideoRef = useRef<HTMLVideoElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const accordionRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Initialize accordion refs
  useEffect(() => {
    accordionRefs.current = accordionRefs.current.slice(0, navigators.length);
  }, []);

  useEffect(() => {
    if (current === 0 && mainVideoRef.current) {
      mainVideoRef.current.play().catch(() => {});
    }
  }, [current]);

  useEffect(() => {
    if (current > 0) {
      const currentNav = navigators.find(nav => nav.id === current);
      if (currentNav?.type === 'video' && featureVideoRef.current) {
        featureVideoRef.current.play().catch(() => {});
      }
    }
  }, [current]);

  const animateImageTransition = (direction: "in" | "out") => {
    const ref = current > 0 && navigators.find(nav => nav.id === current)?.type === 'video' 
      ? featureVideoRef.current 
      : imgRef.current;
    
    if (!ref) return;
    gsap.killTweensOf(ref);
    if (direction === "out") {
      gsap.to(ref, {
        x: "-100%",
        opacity: 0,
        duration: 0.3,
        ease: "power2.in",
      });
    } else {
      gsap.fromTo(
        ref,
        { x: "100%", opacity: 0 },
        { x: "0%", opacity: 1, duration: 0.5, ease: "power2.out" }
      );
    }
  };

  const animateAccordion = (id: number, shouldOpen: boolean) => {
    const accordion = accordionRefs.current[id - 1];
    if (!accordion) return;

    if (shouldOpen) {
      accordion.style.display = 'block';
      void accordion.offsetHeight;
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
      if (mainVideoRef.current) {
        mainVideoRef.current.play().catch(() => {});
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

  const currentNavigator = navigators.find(nav => nav.id === current);

  return (
    <div className="bg-white pb-16">
      {/* Title */}
      <h1 className="text-3xl md:text-4xl font-bold text-black pt-16 pb-8 text-center">
        Take a closer look.
      </h1>

      {/* Carousel Container */}
      <div className="relative w-full max-w-5xl mx-auto h-[60vh] flex items-center justify-start rounded-2xl overflow-hidden mb-10 bg-gray-50">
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
              ref={mainVideoRef}
              src="https://www.apple.com/105/media/us/apple-watch-series-11/2025/cb7dae4b-d675-49db-8fe3-d4f635c1a345/anim/closer-look/large.mp4"
              className="w-full h-full object-cover"
              autoPlay
              loop
              muted
              playsInline
            />
          ) : currentNavigator?.type === 'video' ? (
            <video
              ref={featureVideoRef}
              src={currentNavigator.video}
              className="w-full h-full object-cover"
              autoPlay
              loop
              muted
              playsInline
            />
          ) : (
            <img
              ref={imgRef}
              src={currentNavigator?.img}
              alt={currentNavigator?.title}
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
              <div key={navigator.id} className="w-64 md:w-80">
                <button
                  onClick={() => handleNavigatorClick(navigator.id)}
                  className={`w-full p-3 rounded-full bg-gray-200 transition-all text-left text-black flex justify-between items-center ${
                    current === navigator.id ? "bg-gray-200" : "bg-gray-100 hover:bg-gray-200"
                  }`}
                >
                  <span className="font-medium">
                    {navigator.title}
                  </span>
                  {current === navigator.id ? (
                    openAccordion === navigator.id ? (
                      <Minus
                        size={16}
                        color="black"
                        onClick={(e) => toggleAccordion(navigator.id, e)}
                        className="shrink-0"
                      />
                    ) : (
                      <Plus
                        size={16}
                        color="black"
                        onClick={(e) => toggleAccordion(navigator.id, e)}
                        className="shrink-0"
                      />
                    )
                  ) : (
                    <Plus size={16} color="black" className="shrink-0" />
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
                  <div className="p-3 mt-2 bg-white/90 backdrop-blur-xl text-black text-sm rounded-lg shadow-lg">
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

export default WatchCloserLook;
