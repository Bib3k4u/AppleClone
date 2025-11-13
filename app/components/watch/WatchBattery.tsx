'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function WatchBattery() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const progressCircleRef = useRef<SVGCircleElement>(null);
  const counterRef = useRef<HTMLParagraphElement>(null);
  const descriptionRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !progressCircleRef.current || !counterRef.current) return;

    const circumference = 2 * Math.PI * 720; // 720 is the radius
    
    const ctx = gsap.context(() => {
      // Animate the circular progress
      gsap.fromTo(
        progressCircleRef.current,
        {
          strokeDashoffset: circumference,
        },
        {
          strokeDashoffset: 0,
          duration: 2,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 60%',
            end: 'top 30%',
            scrub: 1,
          },
        }
      );

      // Animate the counter from 0 to 24
      gsap.fromTo(
        counterRef.current,
        {
          textContent: 0,
        },
        {
          textContent: 24,
          duration: 2,
          ease: 'power2.out',
          snap: { textContent: 1 },
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 60%',
            end: 'top 30%',
            scrub: 1,
          },
        }
      );

      // Animate description
      if (descriptionRef.current) {
        gsap.fromTo(
          descriptionRef.current,
          {
            opacity: 0,
            y: 30,
          },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: descriptionRef.current,
              start: 'top 80%',
              end: 'top 60%',
              scrub: 1,
            },
          }
        );
      }

      // Animate stats
      if (statsRef.current) {
        const statCards = statsRef.current.querySelectorAll('.stat-card');
        gsap.fromTo(
          statCards,
          {
            opacity: 0,
            y: 40,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.2,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: statsRef.current,
              start: 'top 80%',
              end: 'top 60%',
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
      className="relative w-full min-h-screen h-auto mb-24 bg-white text-black py-20 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-3xl mx-auto">
        {/* Eyebrow */}
        <div className="text-center mb-12">
          <h2 className="text-sm sm:text-base font-semibold text-gray-600 uppercase tracking-wider">
            Battery
          </h2>
        </div>

        {/* Circular Progress Animation */}
        <div className="flex justify-center items-center mb-16">
          <div className="relative w-full max-w-md aspect-square">
            <svg
              width="100%"
              height="100%"
              viewBox="0 0 1800 1800"
              xmlns="http://www.w3.org/2000/svg"
              preserveAspectRatio="xMidYMid meet"
              className="transform -rotate-90"
            >
              {/* Background Circle */}
              <circle
                cx="900"
                cy="900"
                r="720"
                stroke="#E5EDE9"
                strokeWidth="105"
                fill="transparent"
                strokeLinecap="round"
              />
              {/* Progress Circle */}
              <circle
                ref={progressCircleRef}
                cx="900"
                cy="900"
                r="720"
                stroke="#04DE71"
                strokeWidth="105"
                fill="transparent"
                strokeLinecap="round"
                strokeDasharray={2 * Math.PI * 720}
                strokeDashoffset={2 * Math.PI * 720}
              />
            </svg>

            {/* Text Content in Center */}
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <p className="text-gray-600 text-lg sm:text-xl mb-2">Up to</p>
              <p
                ref={counterRef}
                className="text-7xl sm:text-8xl md:text-9xl font-bold leading-none"
              >
                24
              </p>
              <p className="text-base sm:text-lg md:text-xl font-semibold text-center mt-4 px-4 max-w-xs">
                hours of battery life.<br />Always a positive.
              </p>
            </div>
          </div>
        </div>

        {/* Description Text */}
        <div ref={descriptionRef} className="max-w-4xl mx-auto text-center mb-16 px-4">
          <p className="text-base sm:text-lg md:text-xl text-gray-700 leading-relaxed">
            Longer battery life? You got it. Apple Watch Series 11 delivers up to 24 hours of normal use.
            So even after you've worn your watch all day, the leap in battery life means you can continue 
            to wear it overnight without charging, so you can stay on top of your health data.
          </p>
        </div>

        {/* Stats Container */}
        <div ref={statsRef} className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 max-w-5xl mx-auto px-4">
          {/* Stat 1 - Full Charge */}
          <div className="stat-card text-center space-y-2 p-4">
            <p className="text-xs sm:text-sm text-gray-600 uppercase tracking-wider">Up to</p>
            <p className="text-3xl sm:text-4xl md:text-5xl font-bold text-green-500">24 hr</p>
            <p className="text-xs sm:text-sm text-gray-700">
              of normal use on a<br />full charge
            </p>
          </div>

          {/* Stat 2 - Low Power Mode */}
          <div className="stat-card text-center space-y-2 p-4">
            <p className="text-xs sm:text-sm text-gray-600 uppercase tracking-wider">Up to</p>
            <p className="text-3xl sm:text-4xl md:text-5xl font-bold text-green-500">38 hr</p>
            <p className="text-xs sm:text-sm text-gray-700">
              of normal use in<br />Low Power Mode
            </p>
          </div>

          {/* Stat 3 - Fast Charge */}
          <div className="stat-card text-center space-y-2 p-4">
            <p className="text-xs sm:text-sm text-gray-600 uppercase tracking-wider">Up to</p>
            <p className="text-3xl sm:text-4xl md:text-5xl font-bold text-green-500">8 hr</p>
            <p className="text-xs sm:text-sm text-gray-700">
              of normal use on a<br />
              <span className="text-green-500 font-semibold">15 min fast charge</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
