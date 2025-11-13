'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

interface CarouselCard {
  id: number;
  title: string;
  description: string;
  image: string;
}

export default function Airpods() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardsPerView, setCardsPerView] = useState(4);

  // Update cards per view based on screen size
  useEffect(() => {
    const updateCardsPerView = () => {
      if (window.innerWidth < 640) {
        setCardsPerView(1); // Mobile: 1 card
      } else if (window.innerWidth < 1024) {
        setCardsPerView(2); // Tablet: 2 cards
      } else if (window.innerWidth < 1280) {
        setCardsPerView(3); // Small desktop: 3 cards
      } else {
        setCardsPerView(4); // Large desktop: 4 cards
      }
    };

    updateCardsPerView();
    window.addEventListener('resize', updateCardsPerView);
    return () => window.removeEventListener('resize', updateCardsPerView);
  }, []);

  const cards: CarouselCard[] = [
    {
      id: 1,
      title: 'New ultra-low-noise microphones.',
      description: 'Using advanced computational audio to remove more noise around you than ever, AirPods Pro 3 go zone in (or out) when you need to. And five all-new ear tips including an XXS option fuse a thin layer of soft foam to the silicone shell to give you even better acoustic performance.',
      image: 'https://www.apple.com/v/airpods-pro/r/images/overview/noise-control/gallery/noise_control_low_noise_mic__kb6kvtgc5aa2_large.jpg',
    },
    {
      id: 2,
      title: 'Voice Isolation.',
      description: "AirPods Pro 3 reduce background noise and isolate voices during calls. So whether you're on the bus or in a cafe, every conversation is loud and clear.",
      image: 'https://www.apple.com/v/airpods-pro/r/images/overview/noise-control/gallery/noise_control_voice_isolation__c6b9qlmdbx4y_large.jpg',
    },
    {
      id: 3,
      title: 'Adaptive Audio.',
      description: "AirPods Pro 3 combine Active Noise Cancellation with next-level Transparency, which makes your voice and the world around you sound more natural and vibrant, intelligently adapting to your environment to prioritize what you need to hear, when you need to hear it.",
      image: 'https://www.apple.com/v/airpods-pro/r/images/overview/noise-control/gallery/noise_control_adaptive_audio__gcfn46ubu82u_large.jpg',
    },
    {
      id: 4,
      title: 'Conversation Awareness.',
      description: "AirPods Pro 3 can detect when you're talking to someone nearby and automatically lower the volume of whatever you're listening to. When you're done, the volume goes right back to where you had it.",
      image: 'https://www.apple.com/v/airpods-pro/r/images/overview/noise-control/gallery/noise_control_conversation_awareness__fl1nx541suye_large.jpg',
    },
     {
      id: 5,
      title: 'Conversation Awareness.',
      description: "AirPods Pro 3 can detect when you're talking to someone nearby and automatically lower the volume of whatever you're listening to. When you're done, the volume goes right back to where you had it.",
      image: 'https://www.apple.com/v/airpods-pro/r/images/overview/noise-control/gallery/noise_control_conversation_awareness__fl1nx541suye_large.jpg',
    }
    
  ];

  const maxIndex = Math.max(0, cards.length - cardsPerView);

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => Math.min(prevIndex + 1, maxIndex));
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => Math.max(prevIndex - 1, 0));
  };

  return (
    <section className="w-full min-h-screen bg-white py-8 sm:py-12 lg:py-16 px-2 sm:px-4 lg:px-8">
      <div className="w-full justify-center flex mx-auto">
        <div className="relative">
          <div className="overflow-hidden px-2 sm:px-4">
            <div
              className="flex gap-4 sm:gap-6 transition-transform duration-500 ease-in-out"
              style={{ 
                transform: `translateX(-${currentIndex * (100 / cardsPerView + 1.5)}%)` 
              }}
            >
              {cards.map((card) => (
                <div
                  key={card.id}
                  className="shrink-0 w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] xl:w-[calc(25%-18px)] min-w-[280px] sm:max-w-none"
                >
                  <div className="group cursor-pointer">
                    <div className="relative w-full h-[400px] sm:h-[450px] lg:h-[600px] bg-linear-to-br from-gray-50 to-gray-100 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
                      <Image
                        src={card.image}
                        alt={card.title}
                        fill
                        className="object-cover"
                        unoptimized
                      />
                    </div>
                    <div className="mt-4 sm:mt-6 space-y-2 sm:space-y-3">
                      <h3 className="text-lg sm:text-xl font-semibold text-gray-900 leading-tight">
                        {card.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-gray-600 leading-relaxed line-clamp-3 sm:line-clamp-4">
                        {card.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="absolute -bottom-16 sm:-bottom-20 right-4 sm:right-8 flex items-center gap-2 sm:gap-3 z-10">
            <button
              onClick={prevSlide}
              disabled={currentIndex === 0}
              className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gray-200 hover:bg-gray-300 transition-all duration-300 flex items-center justify-center group shadow-md disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-gray-200"
              aria-label="Previous slide"
            >
              <svg
                className="w-5 h-5 sm:w-6 sm:h-6 text-gray-700 group-hover:text-gray-900 transition-colors"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>

            <button
              onClick={nextSlide}
              disabled={currentIndex >= maxIndex}
              className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gray-200 hover:bg-gray-300 transition-all duration-300 flex items-center justify-center group shadow-md disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-gray-200"
              aria-label="Next slide"
            >
              <svg
                className="w-5 h-5 sm:w-6 sm:h-6 text-gray-700 group-hover:text-gray-900 transition-colors"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
