'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';

gsap.registerPlugin(ScrollTrigger);

export default function AudioPerformance() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const eyebrowRef = useRef<HTMLHeadingElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const copyRef = useRef<HTMLParagraphElement>(null);
  const mainImageRef = useRef<HTMLDivElement>(null);
  const scrollItem1Ref = useRef<HTMLDivElement>(null);
  const scrollItem2Ref = useRef<HTMLDivElement>(null);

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
          trigger: headerRef.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
      });

      // Main image fade in
      gsap.from(mainImageRef.current, {
        opacity: 0,
        scale: 0.95,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: mainImageRef.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
      });

      // Scroll item 1 - acoustics
      if (scrollItem1Ref.current) {
        const image1 = scrollItem1Ref.current.querySelector('.scroll-image');
        const copy1 = scrollItem1Ref.current.querySelector('.scroll-copy');

        gsap.fromTo(
          copy1,
          { opacity: 0, x: -50 },
          {
            opacity: 1,
            x: 0,
            duration: 1,
            scrollTrigger: {
              trigger: scrollItem1Ref.current,
              start: 'top 70%',
              end: 'top 30%',
              scrub: 1,
            },
          }
        );

        gsap.fromTo(
          image1,
          { opacity: 0, x: 50 },
          {
            opacity: 1,
            x: 0,
            duration: 1,
            scrollTrigger: {
              trigger: scrollItem1Ref.current,
              start: 'top 70%',
              end: 'top 30%',
              scrub: 1,
            },
          }
        );
      }

      // Scroll item 2 - driver
      if (scrollItem2Ref.current) {
        const image2 = scrollItem2Ref.current.querySelector('.scroll-image');
        const copy2 = scrollItem2Ref.current.querySelector('.scroll-copy');

        gsap.fromTo(
          image2,
          { opacity: 0, x: -50 },
          {
            opacity: 1,
            x: 0,
            duration: 1,
            scrollTrigger: {
              trigger: scrollItem2Ref.current,
              start: 'top 70%',
              end: 'top 30%',
              scrub: 1,
            },
          }
        );

        gsap.fromTo(
          copy2,
          { opacity: 0, x: 50 },
          {
            opacity: 1,
            x: 0,
            duration: 1,
            scrollTrigger: {
              trigger: scrollItem2Ref.current,
              start: 'top 70%',
              end: 'top 30%',
              scrub: 1,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full bg-gray-50 py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header Section - Centered */}
        <div ref={headerRef} className="text-center mb-16 sm:mb-20 lg:mb-24">
          <h2
            ref={eyebrowRef}
            className="text-orange-600 text-xs sm:text-sm font-semibold uppercase tracking-wider mb-3 sm:mb-4"
          >
            Audio performance
          </h2>
          <h3
            ref={headlineRef}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 sm:mb-8"
          >
            The sound of science.
          </h3>
          <p
            ref={copyRef}
            className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed px-4"
          >
            Powered by the Apple-designed H2 chip, AirPods Pro 3 feature a completely
            redesigned acoustic architecture that brings breathtaking, all-around-you audio to
            everything you listen to — from your pump-up playlist to your weekly FaceTime call
            with family.
          </p>
        </div>

        {/* Main Image - AirPods Pro Pair (No text) */}
        <div ref={mainImageRef} className="mb-20 sm:mb-32">
          <div className="relative w-full max-w-6xl mx-auto">
            <Image
              src="https://www.apple.com/v/airpods-pro/r/images/overview/audio-performance/audio_airpods_pro_pair__v28g95nj97mq_large.png"
              alt="AirPods Pro 3, left and right wireless headphones"
              width={1920}
              height={1080}
              className="w-full h-auto"
              unoptimized
            />
          </div>
        </div>

        {/* Scroll Items Container */}
        <div className="space-y-32 sm:space-y-40 lg:space-y-48">
          {/* Scroll Item 1 - Acoustics (Text on LEFT, Image on RIGHT) */}
          <div ref={scrollItem1Ref} className="relative">
            <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-16">
              <div className="scroll-copy w-full lg:w-1/2 max-w-xl order-2 lg:order-1">
                <p className="text-lg sm:text-xl text-gray-700 leading-relaxed">
                  <strong className="text-gray-900">A new multiport acoustic architecture</strong>{' '}
                  with more precise airflow control — featuring an inward-facing microphone that
                  points directly into the ear canal — delivers deeper bass, vivid vocal clarity,
                  and a wider soundstage, so you never miss a note.
                </p>
              </div>
              <div className="scroll-image w-full lg:w-1/2 order-1 lg:order-2">
                <div className="relative w-full max-w-lg mx-auto">
                  <Image
                    src="https://www.apple.com/v/airpods-pro/r/images/overview/audio-performance/design_endframe__gc2e2e5qz7ue_large.png"
                    alt="AirPods Pro 3, white color, noise-cancelling microphone, silicone tip"
                    width={1200}
                    height={1200}
                    className="w-full h-auto"
                    unoptimized
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Scroll Item 2 - Driver (Image on LEFT, Text on RIGHT) */}
          <div ref={scrollItem2Ref} className="relative">
            <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-16">
              <div className="scroll-image w-full lg:w-1/2">
                <div className="relative w-full max-w-lg mx-auto">
                  <Image
                    src="https://www.apple.com/v/airpods-pro/r/images/overview/audio-performance/audio_airpods_pro_guts__gbhfrhkjpjyy_large.png"
                    alt="AirPods Pro 3, wireless headphone, clear, internal architecture"
                    width={1200}
                    height={1200}
                    className="w-full h-auto"
                    unoptimized
                  />
                </div>
              </div>
              <div className="scroll-copy w-full lg:w-1/2 max-w-xl">
                <p className="text-lg sm:text-xl text-gray-700 leading-relaxed">
                  <strong className="text-gray-900">A custom-built driver and amplifier</strong>{' '}
                  work with the H2 chip to create high-definition, three-dimensional sound, with
                  superlow distortion during playback.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
