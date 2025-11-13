'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';

gsap.registerPlugin(ScrollTrigger);

export default function Fitness() {
  const sectionRef = useRef<HTMLElement>(null);
  const eyebrowRef = useRef<HTMLHeadingElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const section1Ref = useRef<HTMLDivElement>(null);
  const section2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header animations
      gsap.from([eyebrowRef.current, headlineRef.current], {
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

      // First section animation (image from left, text from right)
      if (section1Ref.current) {
        const image1 = section1Ref.current.querySelector('.image-container');
        const text1 = section1Ref.current.querySelector('.text-container');

        gsap.from(image1, {
          opacity: 0,
          x: -100,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section1Ref.current,
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          },
        });

        gsap.from(text1, {
          opacity: 0,
          x: 100,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section1Ref.current,
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          },
        });
      }

      // Second section animation (text from left, image from right)
      if (section2Ref.current) {
        const text2 = section2Ref.current.querySelector('.text-container');
        const image2 = section2Ref.current.querySelector('.image-container');

        gsap.from(text2, {
          opacity: 0,
          x: -100,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section2Ref.current,
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          },
        });

        gsap.from(image2, {
          opacity: 0,
          x: 100,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section2Ref.current,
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
      className="w-full bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 sm:mb-20 lg:mb-24">
          <h2
            ref={eyebrowRef}
            className="text-gray-600 text-xs sm:text-sm font-semibold tracking-wide mb-3 sm:mb-4"
          >
            Fitness
          </h2>
          <h3
            ref={headlineRef}
            className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-gray-900"
          >
            Introducing heart rate sensing.
          </h3>
        </div>

        {/* First Section - Image Center, Text Below */}
        <div
          ref={section1Ref}
          className="mb-20 sm:mb-24 lg:mb-"
        >
          <div className="image-container max-w-xl mx-auto sm:mb-12">
            <Image
              src="https://www.apple.com/v/airpods-pro/r/images/overview/fitness/fitness_hero_endframe__cbbu1uukdjyq_large.png"
              alt="AirPods Pro 3 with heart rate sensing pulsating wave"
              width={1200}
              height={900}
              className="w-full h-auto"
              unoptimized
            />
          </div>
          <div className="text-container max-w-4xl mx-auto text-center">
            <div className="text-base sm:text-lg lg:text-xl text-gray-800 leading-relaxed">
              <p>
                <strong className="text-gray-900">All-new heart rate sensing</strong> helps you track your heart rate and calories burned during workouts.<sup className="text-xs">3</sup> Using LEDs that pulse invisible light 256 times per second — and sensor fusion from the accelerometers — AirPods Pro 3 give you incredibly accurate data for up to 50 different workout types in the Fitness app. And with a more secure in-ear fit, you can go all out and they won't come out.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Second Section - Text Left Half, Large Image Right Half - Full Width */}
      <div className="w-full mt-20 sm:mt-24 lg:mt-32">
        <div
          ref={section2Ref}
          className="grid grid-cols-1 lg:grid-cols-2 gap-0 items-start max-w-[2000px] mx-auto"
        >
          <div className="text-container lg:order-1 order-2 px-4 sm:px-6 lg:px-8 lg:pl-[max(2rem,calc((100vw-80rem)/2))]">
            <div className="space-y-8">
              {/* Fitness App Copy */}
              <div className="text-base sm:text-lg lg:text-xl text-gray-800 leading-relaxed">
                <p>
                  <strong className="text-gray-900">Fitness app.</strong> With just AirPods Pro 3 and iPhone, you can dive into the new workout experience in the Fitness app, which includes things like walking, cycling, and HIIT. You can set your favorite music and podcasts to play automatically when you start a workout. With the new Apple Intelligence–enabled Workout Buddy feature, you can get personalized messages that keep you going.<sup className="text-xs">20</sup> And with access to your Move ring — and even the Burn Bar in Fitness+ — you might just never stop.
                </p>
              </div>

              {/* Water Resistance Callout */}
              <div className="bg-gray-50 rounded-2xl p-6 sm:p-8">
                <div className="flex items-start gap-4 mb-4">
                  <Image
                    src="https://www.apple.com/v/airpods-pro/r/images/overview/fitness/icon_water_resistance__t2rmbvnakkyq_large.png"
                    alt="Water resistance icon"
                    width={20}
                    height={20}
                    className="shrink-0"
                    unoptimized
                  />
                  <h4 className="text-lg sm:text-xl font-semibold text-gray-900 mt-2">
                    IP57 dust, sweat, and water resistance.
                  </h4>
                </div>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                  A first for AirPods, an IP57 rating means AirPods Pro 3 are more durable than ever.<sup className="text-xs">10</sup> Thanks to precision engineering combined with robust testing, you can feel confident during even the sweatiest workouts.
                </p>
              </div>
            </div>
          </div>

          <div className="image-container lg:order-2 order-1 mb-8 lg:mb-0">
            <Image
              src="https://www.apple.com/v/airpods-pro/r/images/overview/fitness/fitness_workout_buddy_lifestyle__eavcyne0aaoi_large.png"
              alt="A runner wearing AirPods Pro 3"
              width={1600}
              height={1800}
              className="w-full h-auto"
              unoptimized
            />
          </div>
        </div>
      </div>
    </section>
  );
}
