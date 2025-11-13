'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const cards = [
  {
    id: 'engraving',
    label: 'Free Engraving',
    headline: 'Personalize your new AirPods.',
    body: 'Make them yours with a mix of emoji, names, initials, and numbers.',
    image: 'https://www.apple.com/v/airpods-pro/r/images/overview/incentive/watch_personalize_short__e504hsifgd2e_large.jpg',
    alt: 'Custom-engraved Apple products: MagSafe Charging Case (USB-C) engraving on front reads: rock-on emoji, MagSafe Charging Case (USB-C), case open, AirPods Pro 3, engraving on front reads: star-struck emoji',
  },
  {
    id: 'delivery',
    label: 'Delivery and Pickup',
    headline: 'Get your order quickly and easily.',
    body: 'Choose two-hour delivery from an Apple Store, free delivery, or easy pickup options.',
    image: 'https://www.apple.com/v/airpods-pro/r/images/overview/incentive/delivery_pickup_short__cbpkg4axy99e_large.jpg',
    alt: 'A carrier bag with the Apple logo on the front center',
  },
  {
    id: 'financing',
    label: 'Financing',
    headline: 'Pay over time, interest-free.',
    body: 'When you choose to check out at Apple with Apple Card Monthly Installments.',
    image: 'https://www.apple.com/v/airpods-pro/r/images/overview/incentive/apple_card_short__frvlox42m6ie_large.jpg',
    alt: 'Apple Card',
  },
  {
    id: 'specialist',
    label: 'Guided Video Shopping',
    headline: 'Shop live with a Specialist.',
    body: 'Let us help you find what you need and answer all of your questions, one on one over video.',
    image: 'https://www.apple.com/v/airpods-pro/r/images/overview/incentive/iphone_specialist_short__eved87stcp26_large.jpg',
    alt: 'A person wearing a t-shirt with Apple logo printed on the top right',
  },
  {
    id: 'store-app',
    label: 'Apple Store App',
    headline: 'Explore a shopping experience designed around you.',
    body: 'Use the app to get a more personal way to shop.',
    image: 'https://www.apple.com/v/airpods-pro/r/images/overview/incentive/apple_store_app_short__fe85q9auybu6_large.jpg',
    alt: 'Apple Store app',
  },
];

export default function WhyApple() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardsPerView, setCardsPerView] = useState(1);
  const sectionRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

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
      // Header animation
      gsap.from(headlineRef.current, {
        opacity: 0,
        y: 30,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
      });

      // Cards staggered animation
      gsap.from('.why-apple-card', {
        opacity: 0,
        y: 40,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: scrollContainerRef.current,
          start: 'top 85%',
        },
      });
    });

    return () => ctx.revert();
  }, []);

  const handlePrevious = () => {
    setCurrentIndex((prev) => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => Math.min(cards.length - cardsPerView, prev + 1));
  };

  const canGoPrevious = currentIndex > 0;
  const canGoNext = currentIndex < cards.length - cardsPerView;

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-gray-50 py-16 sm:py-20 lg:py-28"
    >
      {/* Header */}
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12 mb-12 sm:mb-16">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <h2
            ref={headlineRef}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 max-w-2xl"
          >
            Why Apple is the best
            <br />
            place to buy AirPods.
          </h2>
          <a
            href="#"
            className="text-blue-600 hover:text-blue-700 text-base sm:text-lg font-medium flex items-center gap-1"
          >
            Shop AirPods
            <svg
              className="w-4 h-4"
              fill="currentColor"
              viewBox="0 0 20 20"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fillRule="evenodd"
                d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                clipRule="evenodd"
              />
            </svg>
          </a>
        </div>
      </div>

      {/* Cards Container */}
      <div className="relative">
        <div
          ref={scrollContainerRef}
          className="mx-auto  px-4 sm:px-6 lg:px-8"
        >
          <div className="relative overflow-hidden">
            <div
              className="flex gap-3 sm:gap-4 transition-transform duration-500 ease-out"
              style={{
                transform: `translateX(-${currentIndex * (100 / cardsPerView)}%)`,
              }}
            >
              {cards.map((card) => (
                <div
                  key={card.id}
                  className="why-apple-card shrink-0 w-[280px] sm:w-[320px] lg:w-[340px]"
                >
                  <div className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 h-full group flex flex-col relative">
                    <div className="p-4 sm:p-5 lg:p-6 grow flex flex-col">
                      <div className="mb-4">
                        <h3 className="text-[10px] sm:text-xs font-semibold text-orange-600 uppercase tracking-wider mb-2 sm:mb-3">
                          {card.label}
                        </h3>
                        <h4 className="text-base sm:text-lg lg:text-xl font-bold text-gray-900 mb-2 sm:mb-3 leading-tight">
                          {card.headline}
                        </h4>
                        <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                          {card.body}
                        </p>
                      </div>
                      <div className="relative h-36 sm:h-40 lg:h-44 mt-auto">
                        <Image
                          src={card.image}
                          alt={card.alt}
                          fill
                          className="object-contain object-bottom"
                          unoptimized
                        />
                      </div>
                    </div>
                    {/* Plus button */}
                    <button
                      className="absolute bottom-4 right-4 w-8 h-8 sm:w-10 sm:h-10 bg-gray-900 text-white rounded-full shadow-xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 border-2 border-gray-900"
                      aria-label={`Learn more about ${card.label}`}
                    >
                      <svg
                        className="w-4 h-4 sm:w-5 sm:h-5"
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 36 36"
                        fill="currentColor"
                      >
                        <path d="m24 16.5h-4.5v-4.5c0-.8286-.6719-1.5-1.5-1.5s-1.5.6714-1.5 1.5v4.5h-4.5c-.8281 0-1.5.6714-1.5 1.5s.6719 1.5 1.5 1.5h4.5v4.5c0 .8286.6719 1.5 1.5 1.5s1.5-.6714 1.5-1.5v-4.5h4.5c.8281 0 1.5-.6714 1.5-1.5s-.6719-1.5-1.5-1.5z" />
                      </svg>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Navigation Arrows */}
        <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 flex justify-between px-2 sm:px-4 pointer-events-none">
          <button
            onClick={handlePrevious}
            disabled={!canGoPrevious}
            className={`pointer-events-auto w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gray-900 text-white shadow-xl flex items-center justify-center transition-all duration-300 border-2 border-gray-900 ${
              canGoPrevious
                ? 'opacity-100 hover:bg-gray-800'
                : 'opacity-30 cursor-not-allowed'
            }`}
            aria-label="Previous"
          >
            <svg
              className="w-5 h-5 sm:w-6 sm:h-6"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 36 36"
              fill="currentColor"
            >
              <path d="m20 25c-.3838 0-.7676-.1465-1.0605-.4395l-5.5-5.5c-.5859-.5854-.5859-1.5356 0-2.1211l5.5-5.5c.5859-.5859 1.5352-.5859 2.1211 0 .5859.5854.5859 1.5356 0 2.1211l-4.4395 4.4395 4.4395 4.4395c.5859.5854.5859 1.5356 0 2.1211-.293.293-.6768.4395-1.0605.4395z" />
            </svg>
          </button>
          <button
            onClick={handleNext}
            disabled={!canGoNext}
            className={`pointer-events-auto w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gray-900 text-white shadow-xl flex items-center justify-center transition-all duration-300 border-2 border-gray-900 ${
              canGoNext
                ? 'opacity-100 hover:bg-gray-800'
                : 'opacity-30 cursor-not-allowed'
            }`}
            aria-label="Next"
          >
            <svg
              className="w-5 h-5 sm:w-6 sm:h-6"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 36 36"
              fill="currentColor"
            >
              <path d="m22.5597 16.9375-5.5076-5.5c-.5854-.5854-1.5323-.5825-2.1157.0039-.5835.5869-.5815 1.5366.0039 2.1211l4.4438 4.4375-4.4438 4.4375c-.5854.5845-.5874 1.5342-.0039 2.1211.2922.2944.676.4414 1.0598.4414.3818 0 .7637-.1455 1.0559-.4375l5.5076-5.5c.2815-.2812.4403-.6636.4403-1.0625s-.1588-.7812-.4403-1.0625z" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
