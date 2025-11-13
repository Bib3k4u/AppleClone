"use client";
import React, { useRef, useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface HealthCard {
  id: number;
  title: string;
  description: string;
  image: string;
  wide?: boolean;
}

const healthCards: HealthCard[] = [
  {
    id: 1,
    title: "Wake up to your sleep score.",
    description: "Sleep quality is influenced by factors such as sleep duration, bedtime consistency, how often you wake up and time spent in each sleep stage. Sleep score analyses these factors every night and provides a classification and a score. You'll see how the score is calculated, so you can understand the quality of your sleep and learn how to make it more restorative.",
    image: "https://www.apple.com/in/apple-watch-series-11/images/overview/health/health_sleep_score__d4pcoy8v0cwi_large.jpg",
    wide: true,
  },
  {
    id: 2,
    title: "The Vitals app. Your daily health status, stat.",
    description: "Quickly see your overnight health data — including heart rate, respiratory rate, wrist temperature, blood oxygen and sleep duration — and get notified if multiple metrics are ever outside your typical range.",
    image: "https://www.apple.com/in/apple-watch-series-11/images/overview/health/health_vitals__bkwyh2wqbsqa_large.jpg",
  },
  {
    id: 3,
    title: "Follow your heart on the ECG app.",
    description: "With Series 11 you can check for signs of atrial fibrillation, or AFib, right from your wrist by using the ECG app to generate a single-lead electrocardiogram.",
    image: "https://www.apple.com/v/apple-watch-series-11/b/images/overview/health/health_bpm__egiqpma9ltiu_large.jpg",
    wide: true,
  },
  {
    id: 4,
    title: "Stay on the pulse with the Heart Rate app.",
    description: "You can check your heart rate at any time — and get automatic notifications for a high or low heart rate or an irregular rhythm.",
    image: "https://www.apple.com/in/apple-watch-series-11/images/overview/health/health_heart_rate__fcexfbi9v6em_large.jpg",
  },
  {
    id: 5,
    title: "Cycle Tracking keeps you in the loop.",
    description: "Since cycles vary, the best way to understand what's normal for you is by tracking your menstrual cycle. You can use Cycle Tracking to log your period, record symptoms and get predictions about your next period or fertile window. It can also notify you if a cycle deviation is detected.",
    image: "https://www.apple.com/in/apple-watch-series-11/images/overview/health/health_menstrual_cycle__bnldlt66jv2a_large.jpg",
  },
  {
    id: 6,
    title: "Get retrospective ovulation estimates.",
    description: "Series 11 has advanced sensors that track your wrist temperature while you sleep. The Cycle Tracking app uses this data to provide a retrospective estimate of when you likely ovulated, which can be helpful for family planning.",
    image: "https://www.apple.com/in/apple-watch-series-11/images/overview/health/health_ovulation__uc4iv571raam_large.jpg",
  },
  {
    id: 7,
    title: "Measure your blood oxygen. It's a breathtaking innovation.",
    description: "The Health app on iPhone uses data from the sensor in Apple Watch to enable you to take on-demand readings of your blood oxygen as well as background readings, day and night.",
    image: "https://www.apple.com/v/apple-watch-series-11/b/images/overview/health/health_blood_oxygen__fvqt3tnj37ue_large.jpg",
  },
];

const WatchHealth: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const blurRef = useRef<HTMLDivElement>(null);
  const heroTextRef = useRef<HTMLDivElement>(null);
  const cardsTextRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !blurRef.current) return;

    const ctx = gsap.context(() => {
      // Blur animation for second section
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: 1,
        onUpdate: (self) => {
          if (blurRef.current) {
            const blurAmount = self.progress * 40;
            blurRef.current.style.backdropFilter = `blur(${blurAmount}px)`;
          }
        },
      });

      // Animate hero text
      if (heroTextRef.current) {
        gsap.fromTo(
          heroTextRef.current.children,
          {
            opacity: 0,
            y: 50,
          },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            stagger: 0.2,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: heroTextRef.current,
              start: 'top 80%',
              end: 'top 50%',
              scrub: 1,
            },
          }
        );
      }

      // Animate cards section title
      if (cardsTextRef.current) {
        gsap.fromTo(
          cardsTextRef.current,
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
              trigger: cardsTextRef.current,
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

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      scrollToCard(currentIndex - 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < healthCards.length - 1) {
      setCurrentIndex(currentIndex + 1);
      scrollToCard(currentIndex + 1);
    }
  };

  const scrollToCard = (index: number) => {
    if (scrollContainerRef.current) {
      const card = scrollContainerRef.current.children[index] as HTMLElement;
      if (card) {
        card.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      }
    }
  };

  return (
    <section ref={sectionRef} className="relative w-full min-h-screen bg-black text-white overflow-hidden">
      {/* Hero Section with Background Image */}
      <div className="relative min-h-screen">
        {/* Background Image */}
        <div className="absolute inset-0 w-full h-full">
          <Image
            src="https://www.apple.com/in/apple-watch-series-11/images/overview/health/health_hero__bs99gittogoi_large.jpg"
            alt="Health background"
            fill
            className="object-cover"
            unoptimized
          />
        </div>

        {/* Text Content on Top */}
        <div ref={heroTextRef} className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 lg:pt-20 pb-24 sm:pb-32">
          <div className="max-w-2xl ml-auto mr-0 lg:mr-20">
            <p className="text-blue-400 text-xs sm:text-sm font-semibold mb-3 sm:mb-4 uppercase tracking-wider">Health</p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 leading-tight">
              Know your body by heart.
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-gray-300 leading-relaxed">
              The more insights you have, the more empowered you are to take action. From the ECG app to the Vitals app and more, 
              Apple Watch Series 11 provides a bigger picture of your health, so you can stay informed.
            </p>
          </div>
        </div>
      </div>

      {/* Blurred Background Section with Cards */}
      <div className="relative min-h-screen">
        {/* Blurred Background */}
        <div className="absolute inset-0 w-full h-full">
          <Image
            src="https://www.apple.com/in/apple-watch-series-11/images/overview/health/health_hero__bs99gittogoi_large.jpg"
            alt="Health background blurred"
            fill
            className="object-cover"
            unoptimized
          />
          <div ref={blurRef} className="absolute inset-0 backdrop-blur-0 transition-all duration-300"></div>
        </div>

        {/* Content on Blurred Background */}
        <div className="relative z-10 pt-16 pb-24 flex flex-col justify-center min-h-screen">
          {/* Title */}
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 mb-8 sm:mb-12">
            <h3 ref={cardsTextRef} className="text-xl sm:text-2xl md:text-3xl font-semibold text-center">
              More features to empower your health.
            </h3>
          </div>

          {/* Scrollable Cards */}
          <div className="relative flex-1 flex items-center">
            <div
              ref={scrollContainerRef}
              className="flex gap-6 overflow-x-auto px-4 sm:px-6 lg:px-8 snap-x snap-mandatory scroll-smooth pb-8"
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
              {healthCards.map((card) => (
                <div
                  key={card.id}
                  className="shrink-0 snap-center"
                  style={{ width: card.wide ? '400px' : '300px' }}
                >
                  {/* Card */}
                  <div className="bg-white rounded-3xl overflow-hidden">
                    <Image
                      src={card.image}
                      alt={card.title}
                      width={card.wide ? 800 : 600}
                      height={card.wide ? 450 : 400}
                      className="h-52 sm:h-72 md:h-80 lg:h-64 w-full object-contain block"
                      unoptimized
                    />
                  </div>

                  {/* Description Below Card - same width as parent container */}
                  <div className="mt-6">
                    <h4 className="text-lg sm:text-xl font-semibold mb-3">{card.title}</h4>
                    <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">{card.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Navigation Arrows */}
            <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 flex justify-between px-2 sm:px-4 pointer-events-none z-20">
              <button
                onClick={handlePrevious}
                disabled={currentIndex === 0}
                className={`pointer-events-auto p-3 sm:p-4 rounded-full bg-black/50 hover:bg-black/70 backdrop-blur-sm transition-all ${
                  currentIndex === 0 ? 'opacity-30 cursor-not-allowed' : 'opacity-80 hover:opacity-100'
                }`}
              >
                <ChevronLeft size={28} color="white" strokeWidth={2.5} />
              </button>
              <button
                onClick={handleNext}
                disabled={currentIndex === healthCards.length - 1}
                className={`pointer-events-auto p-3 sm:p-4 rounded-full bg-black/50 hover:bg-black/70 backdrop-blur-sm transition-all ${
                  currentIndex === healthCards.length - 1 ? 'opacity-30 cursor-not-allowed' : 'opacity-80 hover:opacity-100'
                }`}
              >
                <ChevronRight size={28} color="white" strokeWidth={2.5} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WatchHealth;
