'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';

gsap.registerPlugin(ScrollTrigger);

export default function HearingHealth() {
  const sectionRef = useRef<HTMLElement>(null);
  const eyebrowRef = useRef<HTMLHeadingElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardsPerView, setCardsPerView] = useState(3);

  const cards = [
    {
      id: 1,
      image: 'https://www.apple.com/v/airpods-pro/r/images/overview/hearing-health/battery_startframe__gd2rd0dmx866_large.jpg',
      title: 'Battery life.',
      description: 'Hearing Aid users now get 67 percent more battery life in Transparency on a single charge. That\'s a total of up to 10 hours, making it easier than ever to use this breakthrough capability morning, noon, and night.',
      overlay: '4 more hours\nfor the Hearing Aid feature',
      hasOverlay: true,
    },
    {
      id: 2,
      image: 'https://www.apple.com/v/airpods-pro/r/images/overview/hearing-health/hearing_health_conversation_boost__cn2jd958nnde_large.jpg',
      title: 'Automatic Conversation Boost.',
      description: 'Now when you\'re having a conversation in a busy restaurant or office, Conversation Boost will automatically amplify the voice of the person you\'re talking to while minimizing the distracting noises around you.',
      hasOverlay: false,
    },
    {
      id: 3,
      image: 'https://www.apple.com/v/airpods-pro/r/images/overview/hearing-health/hearing_health_hearing_test__dk85fxy6khci_large.jpg',
      title: 'Hearing Test and Hearing Aid.',
      description: 'With a better fit and increased noise cancellation, you can now take a scientifically validated Hearing Test in a broader range of everyday background conditions — from the comfort of your home.',
      hasOverlay: false,
    },
    {
      id: 4,
      image: 'https://www.apple.com/v/airpods-pro/r/images/overview/hearing-health/hearing_health_hearing_protection__d4fo4gj3b9ci_large.jpg',
      title: 'Hearing Protection.',
      description: 'In addition to passive noise reduction from the ear tips, active Hearing Protection helps prevent exposure to loud environmental noise.',
      overlay: 'Hearing Protection on',
      hasOverlay: true,
    },
  ];

  useEffect(() => {
    const updateCardsPerView = () => {
      if (window.innerWidth >= 1280) {
        setCardsPerView(4);
      } else if (window.innerWidth >= 768) {
        setCardsPerView(2);
      } else {
        setCardsPerView(1);
      }
    };

    updateCardsPerView();
    window.addEventListener('resize', updateCardsPerView);

    return () => window.removeEventListener('resize', updateCardsPerView);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Staggered fade-in for header elements
      gsap.from([eyebrowRef.current, headlineRef.current, copyRef.current], {
        opacity: 0,
        y: 30,
        duration: 1,
        stagger: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 60%',
          toggleActions: 'play none none reverse',
        },
      });

      // Image parallax effect
      if (imageRef.current) {
        gsap.to(imageRef.current, {
          y: -50,
          ease: 'none',
          scrollTrigger: {
            trigger: imageRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          },
        });
      }

      // Carousel cards animation
      if (carouselRef.current) {
        const cards = carouselRef.current.querySelectorAll('.carousel-card');
        gsap.from(cards, {
          opacity: 0,
          y: 50,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: carouselRef.current,
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handlePrevious = () => {
    setCurrentIndex((prev) => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => Math.min(cards.length - cardsPerView, prev + 1));
  };

  return (
    <section
      ref={sectionRef}
      className="w-full bg-gray-50 py-16 sm:py-20 lg:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-12 sm:mb-16 lg:mb-20">
          {/* Left Side - Headline */}
          <div className="lg:col-span-7">
            <h2
              ref={eyebrowRef}
              className="text-gray-600 text-xs sm:text-sm font-semibold tracking-wide mb-3 sm:mb-4"
            >
              Hearing Health
            </h2>
            <h3
              ref={headlineRef}
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-gray-900 leading-tight"
            >
              Check, aid, and help protect your hearing.
            </h3>
          </div>

          {/* Right Side - Copy */}
          <div
            ref={copyRef}
            className="lg:col-span-5 flex flex-col justify-end"
          >
            <div className="text-base sm:text-lg text-gray-700 leading-relaxed space-y-4">
              <p>
                AirPods Pro 3 bring improvements to the world's first end-to-end hearing health experience.<sup className="text-xs">6</sup> Now you can take a scientifically validated Hearing Test in a broader range of background conditions. The Hearing Aid feature adds improved voice clarity, automatic Conversation Boost,<sup className="text-xs">7</sup> and 67 percent more battery life in Transparency on a single charge.<sup className="text-xs">8</sup> And active Hearing Protection helps prevent exposure to loud environmental noise.<sup className="text-xs">21</sup>
              </p>
              <p>
                <a href="#" className="text-blue-600 hover:underline inline-flex items-center gap-2">
                  Learn more
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Hero Image */}
        <div ref={imageRef} className="relative w-full overflow-hidden rounded-3xl">
          <Image
            src="https://www.apple.com/v/airpods-pro/r/images/overview/hearing-health/hearing_health_lifestyle__cj3yilvm69ea_large.png"
            alt="A person wearing AirPods Pro 3 with soundwaves around their ear"
            width={2560}
            height={1440}
            className="w-full h-auto"
            priority
            unoptimized
          />
        </div>
      </div>

      {/* Carousel Section */}
      <div className="w-full mt-16 sm:mt-20 lg:mt-24 px-4 sm:px-6 lg:px-8">
        <div className=" mx-auto">
          <div className="relative">
            {/* Carousel Container */}
            <div ref={carouselRef} className="overflow-hidden">
              <div
                className="flex transition-transform duration-500 ease-out"
                style={{
                  transform: `translateX(-${currentIndex * (100 / cardsPerView)}%)`,
                }}
              >
                {cards.map((card) => (
                  <div
                    key={card.id}
                    className="carousel-card shrink-0 px-3"
                    style={{ width: `${100 / cardsPerView}%` }}
                  >
                    {/* Card - Image Only */}
                    <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 mb-4 sm:mb-6">
                      <div className="relative w-full h-[400px] sm:h-[450px] lg:h-[600px] bg-gray-100">
                        <Image
                          src={card.image}
                          alt={card.title}
                          fill
                          className="object-cover"
                          unoptimized
                        />
                        {card.hasOverlay && card.overlay && (
                          <div className="absolute bottom-6 left-0 right-0 px-6">
                            <div className="text-center text-gray-900">
                              {card.overlay.split('\n').map((line, i) => (
                                <div key={i} className={i === 0 ? 'text-2xl sm:text-3xl font-bold mb-1' : 'text-sm sm:text-base'}>
                                  {line}
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                    
                    {/* Description Below Card */}
                    <div className="mt-4 sm:mt-6 space-y-2 sm:space-y-3 px-2">
                      <h4 className="text-lg sm:text-xl font-semibold text-gray-900 leading-tight">
                        {card.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                        {card.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Navigation Arrows */}
            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={handlePrevious}
                disabled={currentIndex === 0}
                className="w-10 h-10 rounded-full bg-gray-200 hover:bg-gray-300 disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center transition-all"
                aria-label="Previous"
              >
                <svg className="w-5 h-5 text-gray-900" fill="currentColor" viewBox="0 0 36 36">
                  <path d="m20 25c-.3838 0-.7676-.1465-1.0605-.4395l-5.5-5.5c-.5859-.5854-.5859-1.5356 0-2.1211l5.5-5.5c.5859-.5859 1.5352-.5859 2.1211 0 .5859.5854.5859 1.5356 0 2.1211l-4.4395 4.4395 4.4395 4.4395c.5859.5854.5859 1.5356 0 2.1211-.293.293-.6768.4395-1.0605.4395z"></path>
                </svg>
              </button>
              <button
                onClick={handleNext}
                disabled={currentIndex >= cards.length - cardsPerView}
                className="w-10 h-10 rounded-full bg-gray-200 hover:bg-gray-300 disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center transition-all"
                aria-label="Next"
              >
                <svg className="w-5 h-5 text-gray-900" fill="currentColor" viewBox="0 0 36 36">
                  <path d="m22.5597 16.9375-5.5076-5.5c-.5854-.5854-1.5323-.5825-2.1157.0039-.5835.5869-.5815 1.5366.0039 2.1211l4.4438 4.4375-4.4438 4.4375c-.5854.5845-.5874 1.5342-.0039 2.1211.2922.2944.676.4414 1.0598.4414.3818 0 .7637-.1455 1.0559-.4375l5.5076-5.5c.2815-.2812.4403-.6636.4403-1.0625s-.1588-.7812-.4403-1.0625z"></path>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
