'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function BatteryLife() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const eyebrowRef = useRef<HTMLHeadingElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const copyRef = useRef<HTMLParagraphElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const findMyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header staggered animation
      gsap.from([eyebrowRef.current, headlineRef.current, copyRef.current], {
        opacity: 0,
        y: 30,
        duration: 1,
        stagger: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
      });

      // Parallax effect for the main image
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

      // Stats staggered fade-in
      gsap.from('.stat-item', {
        opacity: 0,
        y: 40,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: statsRef.current,
          start: 'top 85%',
        },
      });

      // Find My section animation
      gsap.from(findMyRef.current, {
        opacity: 0,
        y: 50,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: findMyRef.current,
          start: 'top 85%',
        },
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-gray-50 py-16 sm:py-20 lg:py-28"
    >
      {/* Header */}
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12 mb-12 sm:mb-16">
        <div className="text-center">
          <h2
            ref={eyebrowRef}
            className="text-sm sm:text-base font-semibold text-orange-600 uppercase tracking-wider mb-3 sm:mb-4"
          >
            All-day battery life
          </h2>
          <h3
            ref={headlineRef}
            className="text-4xl sm:text-5xl lg:text-7xl font-bold text-gray-900 mb-6 sm:mb-8"
          >
            They're workin'
            <br />9 to 5.
          </h3>
          <p
            ref={copyRef}
            className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed"
          >
            The MagSafe Charging Case is full of helpful features — like a built-in
            speaker and more powerful Precision Finding — that let you keep track of
            your AirPods Pro 3 no matter where they are. And now just a single charge
            will take you all the way through the workday. Plus overtime.
          </p>
        </div>
      </div>

      {/* Main Image with Parallax */}
      <div
        ref={imageRef}
        className="relative w-full flex justify-center items-center mb-12 sm:mb-16 lg:mb-20"
      >
        <Image
          src="https://www.apple.com/v/airpods-pro/r/images/overview/battery/case__b87ou7jna9de_large.png"
          alt="AirPods Pro 3 and MagSafe Charging Case (USB-C), rounded case exterior, LED power indicator, case lid open, white color, wireless headphones with silicone tips, stem interior features letter L and letter R"
          width={200}
          height={200}
          className="w-64 h-auto"
          unoptimized
        />
      </div>

      {/* Battery Stats */}
      <div
        ref={statsRef}
        className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12 mb-16 sm:mb-20 lg:mb-28"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 max-w-5xl mx-auto">
          {/* Stat 1 */}
          <div className="stat-item text-center">
            <div className="mb-6 sm:mb-8">
              <p className="text-sm sm:text-base text-gray-500 mb-2">Up to</p>
              <p className="text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900 mb-3 sm:mb-4">
                8 hrs
              </p>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                of battery life with Active Noise
                <br />
                Cancellation on a single charge
              </p>
            </div>
            <div className="inline-block bg-white rounded-2xl px-6 py-3 shadow-sm border border-gray-200">
              <p className="text-sm sm:text-base text-gray-900">
                <strong>2 hours more</strong> than AirPods Pro 2
              </p>
            </div>
          </div>

          {/* Stat 2 */}
          <div className="stat-item text-center">
            <div className="mb-6 sm:mb-8">
              <p className="text-sm sm:text-base text-gray-500 mb-2">Up to</p>
              <p className="text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900 mb-3 sm:mb-4">
                10 hrs
              </p>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                of battery life in Transparency with the
                <br />
                Hearing Aid feature on a single charge
              </p>
            </div>
            <div className="inline-block bg-white rounded-2xl px-6 py-3 shadow-sm border border-gray-200">
              <p className="text-sm sm:text-base text-gray-900">
                <strong>4 hours more</strong> than AirPods Pro 2
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Find My Section */}
      <div
        ref={findMyRef}
        className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-12"
      >
        <div className="bg-white rounded-3xl overflow-hidden shadow-lg">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
            {/* Text Content */}
            <div className="p-8 sm:p-10 lg:p-12 xl:p-16 flex flex-col justify-center">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
                Find My with
                <br />
                Precision Finding.
              </h2>
              <p className="text-base sm:text-lg text-gray-600 leading-relaxed mb-8">
                Easily locate the exact place you left your AirPods Pro. A new
                generation of Ultra Wideband technology in the Charging Case
                increases the distance for Precision Finding by 1.5x. And with a
                built-in speaker in the case, you'll be able to find your AirPods no
                matter how deep in the couch cushions they are.
              </p>
              <div className="inline-block border-t border-gray-200 pt-6">
                <p className="text-sm sm:text-base font-semibold text-gray-900">
                  1.5x increase with AirPods Pro 3
                </p>
              </div>
            </div>

            {/* Image Content */}
            <div className="relative min-h-[250px] lg:min-h-[400px]">
              <Image
                src="https://www.apple.com/v/airpods-pro/r/images/overview/battery/find_my__cvjw4c07da2q_large.jpg"
                alt="Find My with Precision Finding feature on iPhone 17 Pro screen"
                fill
                className="object-contain"
                unoptimized
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
