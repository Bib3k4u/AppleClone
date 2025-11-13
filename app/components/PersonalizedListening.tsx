'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';

gsap.registerPlugin(ScrollTrigger);

export default function PersonalizedListening() {
  const sectionRef = useRef<HTMLElement>(null);
  const eyebrowRef = useRef<HTMLHeadingElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const copyRef = useRef<HTMLParagraphElement>(null);
  const calloutsRef = useRef<HTMLDivElement>(null);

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

      // Staggered fade-in for callout cards
      const calloutCards = calloutsRef.current?.querySelectorAll('.callout');
      if (calloutCards) {
        gsap.from(calloutCards, {
          opacity: 0,
          y: 50,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: calloutsRef.current,
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full bg-gray-100 py-16 sm:py-20 lg:py-24"
    >
      {/* Image with Header and Cards Overlay - Full Width */}
      <div className="relative w-full">
          {/* Background Image */}
          <div className="relative w-full">
            <Image
              src="https://www.apple.com/v/airpods-pro/r/images/overview/personalized-listening/personalized_listening__geshsqt82yeu_large.jpg"
              alt="AirPods Pro 3 inserted in the ear of a dancer"
              width={2880}
              height={1620}
              className="w-full h-auto"
              priority
              unoptimized
            />
          </div>

          {/* Header Section - Positioned at Top Center of Image */}
          <div className="absolute top-8 sm:top-12 lg:top-16 left-0 right-0 px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-4xl mx-auto">
              <h2
                ref={eyebrowRef}
                className="text-gray-600 text-xs sm:text-sm font-semibold tracking-wide mb-3 sm:mb-4"
              >
                Personalized listening
              </h2>
              <h3
                ref={headlineRef}
                className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-gray-900 mb-6 sm:mb-8"
              >
                For your ears only.
              </h3>
              <p
                ref={copyRef}
                className="text-base sm:text-lg lg:text-xl text-gray-800 max-w-3xl mx-auto leading-relaxed"
              >
                AirPods Pro 3 feature next-generation Adaptive EQ, which customizes a sound
                signature for your unique ear geometry and fit. And Personalized Volume uses machine
                learning to understand your listening patterns and adapt to your preferences over
                time.
              </p>
            </div>
          </div>

          {/* Callout Cards - Positioned at Bottom of Image */}
          <div
            ref={calloutsRef}
            className="absolute bottom-16 sm:bottom-20 lg:bottom-24 left-0 right-0 px-4 sm:px-6 lg:px-8"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6 max-w-6xl mx-auto">
              {/* Card 1 - Adaptive EQ */}
              <div className="callout bg-black/90 backdrop-blur-sm rounded-2xl p-6 sm:p-8 hover:scale-105 transition-transform duration-300">
              <div className="callout-icon-wrapper mb-6">
                <Image
                  src="https://www.apple.com/v/airpods-pro/r/images/overview/personalized-listening/icon_adaptive_eq__byv4qlrb6cz6_large.png"
                  alt="Adaptive EQ icon"
                  width={80}
                  height={80}
                  className="mx-auto"
                  unoptimized
                />
              </div>
              <div className="subsection-copy-block">
                <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
                  <strong className="text-white block mb-2">Adaptive EQ</strong>
                  tunes music to your ears in real time based on the fit of your AirPods.
                  Inward-facing microphones measure what you're hearing, then adjust the low to
                  high frequencies of a song — so you get consistently detailed playback, every
                  time.
                </p>
              </div>
            </div>

            {/* Card 2 - Personalized Spatial Audio */}
            <div className="callout bg-black/90 backdrop-blur-sm rounded-2xl p-6 sm:p-8 hover:scale-105 transition-transform duration-300">
              <div className="callout-icon-wrapper mb-6">
                <Image
                  src="https://www.apple.com/v/airpods-pro/r/images/overview/personalized-listening/icon_personalized_spatial_audio__s1e3hae8l4ya_large.png"
                  alt="Personalized Spatial Audio icon"
                  width={80}
                  height={80}
                  className="mx-auto"
                  unoptimized
                />
              </div>
              <div className="subsection-copy-block">
                <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
                  <strong className="text-white block mb-2">Personalized Spatial Audio</strong>
                  uses the TrueDepth camera on your iPhone to create a custom profile based on the
                  geometry of your head, delivering deeply immersive sound tailored to you.
                </p>
              </div>
            </div>

            {/* Card 3 - Dynamic Head Tracking */}
            <div className="callout bg-black/90 backdrop-blur-sm rounded-2xl p-6 sm:p-8 hover:scale-105 transition-transform duration-300">
              <div className="callout-icon-wrapper mb-6">
                <Image
                  src="https://www.apple.com/v/airpods-pro/r/images/overview/personalized-listening/icon_dynamic_head_tracking__c4hu1xaevcuq_large.png"
                  alt="Dynamic head tracking icon"
                  width={80}
                  height={80}
                  className="mx-auto"
                  unoptimized
                />
              </div>
              <div className="subsection-copy-block">
                <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
                  <strong className="text-white block mb-2">Dynamic head tracking</strong>
                  makes conversations feel like they're happening in the same room — whether you're
                  gaming with friends or hosting a Group FaceTime call with family.
                </p>
              </div>
              </div>
            </div>
          </div>
        </div>
    </section>
  );
}
