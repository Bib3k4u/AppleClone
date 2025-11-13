'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const fitnessCards = [
  {
    id: 'training-load',
    title: 'Get a load of training load.',
    description: 'Know when to push or when to recover thanks to helpful insights that make it easier for you to see the impact your workouts have on your body over time.',
    image: 'https://www.apple.com/v/apple-watch-series-11/b/images/overview/fitness/fitness_training_load__drwwb5vdc7ue_large.jpg',
  },
  {
    id: 'custom-workout',
    title: 'Create a Custom Workout.',
    description: 'Tailor your workout and training style on your Apple Watch or iPhone by modifying time, distance or calorie goals. You can also receive alerts for pace, heart rate, cadence and power.',
    image: 'https://www.apple.com/v/apple-watch-series-11/b/images/overview/fitness/fitness_custom_workouts__oguy124n47um_large.jpg',
  },
  {
    id: 'workout-data',
    title: 'Your workout data on your iPhone.',
    description: 'The fitness data from Series 11 appears in the Fitness app on iPhone. Track your progress, view completed workouts, change your goals and share your activity with others.',
    image: 'https://www.apple.com/in/apple-watch-series-11/images/overview/fitness/fitness_summary__ci3oti7zl4ya_large.jpg',
  },
  {
    id: 'workout-media',
    title: 'Workout media that tunes in to you.',
    description: 'Let Apple Music choose the best playlist based on the workout you\'re doing and the music you love. Or simply select a playlist or podcast that\'s suggested for you.',
    image: 'https://www.apple.com/v/apple-watch-series-11/b/images/overview/fitness/fitness_media__cvgli5j0us66_large.jpg',
  },
];

export default function WatchFitness() {
  const blurSectionRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const firstRowRef = useRef<HTMLDivElement>(null);
  const secondRowRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    // Animate header
    if (headerRef.current) {
      const ctx = gsap.context(() => {
        const children = Array.from(headerRef.current?.children || []);
        if (children.length > 0) {
          gsap.from(children, {
            scrollTrigger: {
              trigger: headerRef.current,
              start: 'top 80%',
              end: 'top 50%',
              scrub: 1,
            },
            y: 50,
            opacity: 0,
            stagger: 0.2,
          });
        }
      });

      return () => ctx.revert();
    }
  }, []);

  useEffect(() => {
    // Animate first row (image left, text right)
    if (firstRowRef.current) {
      const ctx = gsap.context(() => {
        const imageLeft = firstRowRef.current?.querySelector('.image-left');
        const textRight = firstRowRef.current?.querySelector('.text-right');

        if (imageLeft) {
          gsap.from(imageLeft, {
            scrollTrigger: {
              trigger: firstRowRef.current,
              start: 'top 80%',
              end: 'top 50%',
              scrub: 1,
            },
            x: -100,
            opacity: 0,
          });
        }

        if (textRight) {
          gsap.from(textRight, {
            scrollTrigger: {
              trigger: firstRowRef.current,
              start: 'top 80%',
              end: 'top 50%',
              scrub: 1,
            },
            x: 100,
            opacity: 0,
          });
        }
      });

      return () => ctx.revert();
    }
  }, []);

  useEffect(() => {
    // Animate second row (text left, image right)
    if (secondRowRef.current) {
      const ctx = gsap.context(() => {
        const textLeft = secondRowRef.current?.querySelector('.text-left');
        const imageRight = secondRowRef.current?.querySelector('.image-right');

        if (textLeft) {
          gsap.from(textLeft, {
            scrollTrigger: {
              trigger: secondRowRef.current,
              start: 'top 80%',
              end: 'top 50%',
              scrub: 1,
            },
            x: -100,
            opacity: 0,
          });
        }

        if (imageRight) {
          gsap.from(imageRight, {
            scrollTrigger: {
              trigger: secondRowRef.current,
              start: 'top 80%',
              end: 'top 50%',
              scrub: 1,
            },
            x: 100,
            opacity: 0,
          });
        }
      });

      return () => ctx.revert();
    }
  }, []);

  useEffect(() => {
    if (!blurSectionRef.current) return;

    const blurElement = blurSectionRef.current.querySelector('.blur-overlay') as HTMLElement;
    
    if (blurElement) {
      const ctx = gsap.context(() => {
        ScrollTrigger.create({
          trigger: blurSectionRef.current,
          start: 'top bottom',
          end: 'top top',
          scrub: true,
          onUpdate: (self) => {
            const blurAmount = self.progress * 40;
            const brightness = 100 - (self.progress * 60);
            blurElement.style.backdropFilter = `blur(${blurAmount}px) brightness(${brightness}%)`;
          },
        });
      });

      return () => ctx.revert();
    }
  }, []);

  const scroll = (direction: 'left' | 'right') => {
    if (!scrollContainerRef.current) return;
    
    const container = scrollContainerRef.current;
    const cardWidth = container.children[0]?.clientWidth || 0;
    const gap = 24;
    const scrollAmount = cardWidth + gap;
    
    if (direction === 'left') {
      container.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    } else {
      container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <section className="relative w-full bg-black text-white">
      {/* Main White Background Section */}
      <div className="relative bg-white text-black py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div ref={headerRef} className="max-w-4xl mx-auto text-center space-y-4 sm:space-y-6 mb-12 sm:mb-16 lg:mb-20">
            <p className="text-orange-500 text-xs sm:text-sm md:text-base font-semibold tracking-wider uppercase">
              Fitness
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight px-4">
              Better by <br className="hidden sm:block" />
              <span className="whitespace-nowrap">every measure.</span>
            </h2>
            <div className="max-w-3xl mx-auto px-4">
              <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-700 leading-relaxed">
                Whether you're training for a marathon or swimming laps, Apple Watch 
                Series 11 serves up endless ways to work out. And it uses helpful metrics to 
                count every move, so you know how to push harder and train smarter. Let's go 
                — the starting line is on your wrist.
              </p>
            </div>
          </div>

          {/* First Row - Image Left, Text Right */}
          <div ref={firstRowRef} className="grid md:grid-cols-2 gap-12 items-center mb-20">
            {/* Left - Workout Endframe Image */}
            <div className="image-left relative h-[400px] md:h-[500px]">
              <Image
                src="https://www.apple.com/v/apple-watch-series-11/b/images/overview/activity/workout_endframe__dxjp8ff0co8y_large.jpg"
                alt="Apple Watch showing outdoor run workout"
                fill
                className="object-contain"
              />
            </div>

            {/* Right - Workout Callout */}
            <div className="text-right space-y-4">
              <div className="w-16 h-16 relative">
                <Image
                  src="https://www.apple.com/v/apple-watch-series-11/b/images/overview/activity/activity_icon_workout__ebiu15hvym4i_large.png"
                  alt="Workout icon"
                  width={64}
                  height={64}
                  className="object-contain"
                />
              </div>
              <h3 className="text-2xl sm:text-3xl font-semibold">
                A refreshed Workout app.
              </h3>
              <p className="text-gray-700 text-lg">
                An improved layout highlights four new corner buttons, making it even quicker 
                to access your go-to features like Pacer, Race Route and Custom Workout.
              </p>
            </div>
          </div>

          {/* Second Row - Text Left, Image Right */}
          <div ref={secondRowRef} className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left - Activity Rings Callout */}
            <div className="text-left space-y-4">
              <div className="w-16 h-16 relative">
                <Image
                  src="https://www.apple.com/v/apple-watch-series-11/b/images/overview/fitness/fitness_icon_rings__lkulbgkhcpea_large.png"
                  alt="Activity rings icon"
                  width={64}
                  height={64}
                  className="object-contain"
                />
              </div>
              <h3 className="text-2xl sm:text-3xl font-semibold">
                Run circles around your Activity rings.
              </h3>
              <p className="text-gray-700 text-lg">
                Move. Exercise. Stand. The Activity app can track your daily activity. 
                You can easily pause your rings or adjust your goals for each day of the week.
              </p>
            </div>

            {/* Right - Activity Rings Watch Image */}
            <div className="image-right relative h-[400px] md:h-[500px]">
              <Image
                src="https://www.apple.com/v/apple-watch-series-11/b/images/overview/activity/activity_hero_hw_right__7zqajh0vdn6e_large.png"
                alt="Apple Watch showing activity rings"
                fill
                className="object-contain"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Second Section - Blurred Background with Motivation Text and Gallery */}
      <div ref={blurSectionRef} className="relative min-h-screen">
        {/* Background Image */}
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(https://www.apple.com/v/apple-watch-series-11/b/images/overview/fitness/fitness_hero__f9uqyx14gmmq_xlarge.jpg)' }}
        />
        
        {/* Blur Overlay */}
        <div className="blur-overlay absolute inset-0 z-10" style={{ backdropFilter: 'blur(0px) brightness(100%)' }} />

        {/* Content */}
        <div className="relative z-20 flex flex-col min-h-screen py-20">
          {/* Motivation Text */}
          <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full mb-16">
            <div className="grid md:grid-cols-2 gap-8 md:gap-12">
              <div>
                <h3 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight">
                  To know you is to move you.
                </h3>
              </div>
              <div className="space-y-6">
                <p className="text-base sm:text-lg md:text-xl text-gray-300 leading-relaxed">
                  Now, in addition to detailed insights, Apple Watch Series 11 provides 
                  personalised fitness encouragement. With Apple Intelligence from your nearby 
                  iPhone, Workout Buddy gives you audible motivation in real time. Together with 
                  Workout media, Heart Rate Zones and Custom Workouts, there are even more brains 
                  behind the burn.
                </p>
              </div>
            </div>

            {/* Workout Buddy Headline */}
            <div className="mt-20 md:ml-auto md:max-w-2xl">
              <h3 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-8 glow-text">
                Way to go! That was your fastest 5K ever.
              </h3>
              <div className="space-y-4">
                <p className="font-semibold text-lg">Meet your new Workout Buddy.</p>
                <p className="text-gray-400">
                  A brand-new text-to-speech model generates personalised pep talks so it has the 
                  right energy, style and tone for a workout. Time to buddy up.
                </p>
              </div>
            </div>
          </div>

          {/* Scrollable Cards Gallery */}
          <div className="relative flex-1 flex items-center px-4 sm:px-6 lg:px-8">
            <div
              ref={scrollContainerRef}
              className="flex gap-6 overflow-x-auto px-4 snap-x snap-mandatory scroll-smooth pb-8"
              style={{
                scrollbarWidth: 'none',
                msOverflowStyle: 'none',
                WebkitOverflowScrolling: 'touch'
              }}
              onScroll={(e) => {
                const container = e.currentTarget;
                const scrollPosition = container.scrollLeft;
                const cardWidth = container.children[0]?.clientWidth || 0;
                const newIndex = Math.round(scrollPosition / (cardWidth + 24));
                setCurrentIndex(newIndex);
              }}
            >
              {fitnessCards.map((card) => (
                <div
                  key={card.id}
                  className="shrink-0 snap-center"
                  style={{ width: '400px' }}
                >
                  {/* Card Image */}
                  <div className="bg-white/5 backdrop-blur-sm rounded-3xl overflow-hidden mb-4">
                    <div className="relative">
                      <Image
                        src={card.image}
                        alt={card.title}
                        width={800}
                        height={600}
                        className="h-64 sm:h-72 md:h-80 lg:h-96 w-full object-contain"
                      />
                    </div>
                  </div>

                  {/* Card Description */}
                  <div className="space-y-2 px-2">
                    <h4 className="text-lg sm:text-xl font-semibold">
                      {card.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                      {card.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Navigation Arrows */}
            <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 flex justify-between pointer-events-none px-4">
              <button
                onClick={() => scroll('left')}
                disabled={currentIndex === 0}
                className="pointer-events-auto p-3 rounded-full bg-black/50 hover:bg-black/70 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                aria-label="Previous card"
              >
                <ChevronLeft className="w-7 h-7" strokeWidth={2.5} />
              </button>
              <button
                onClick={() => scroll('right')}
                disabled={currentIndex >= fitnessCards.length - 1}
                className="pointer-events-auto p-3 rounded-full bg-black/50 hover:bg-black/70 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                aria-label="Next card"
              >
                <ChevronRight className="w-7 h-7" strokeWidth={2.5} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .glow-text {
          text-shadow: 0 0 20px rgba(255, 255, 255, 0.3),
                       0 0 40px rgba(255, 255, 255, 0.2);
        }
      `}</style>
    </section>
  );
}
