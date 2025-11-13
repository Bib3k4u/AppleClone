'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const tabs = [
  {
    id: 'live-translation',
    label: 'Live Translation',
    image: 'https://www.apple.com/v/airpods-pro/r/images/overview/magical/magical_experience_live_translation__gjk070yu926a_large.jpg',
    alt: "AirPods Pro 3, earbud with silicone tip, Live Translation changes Spanish characters reading 'hola' to English text reading 'hello'",
    caption: {
      title: 'With Live Translation,',
      description: 'powered by Apple Intelligence, you can listen to people speaking in different languages and hear translations through your AirPods Pro 3. To respond, just speak naturally, and your words will appear in the other person\'s language on your iPhone screen. To make the experience even more magical, if you both have AirPods Pro 3, you can each speak in your own language and hear translations through your AirPods.',
    },
    note: 'Available in select languages and regions. For more information, see Feature Availability.',
  },
  {
    id: 'controls',
    label: 'Controls',
    image: 'https://www.apple.com/v/airpods-pro/r/images/overview/magical/magical_experience_controls__bfwb869bitbm_large.jpg',
    alt: 'AirPods Pro 3, wireless headphone, white color, short stem',
    caption: {
      title: 'Simple touch controls',
      description: 'let you do things like raise and lower volume, skip tracks, and send "Unknown Caller" straight to voicemail. And the new camera remote feature lets you control your iPhone to record a video or snap a pic, even from afar.',
    },
  },
  {
    id: 'siri',
    label: 'Siri',
    caption: {
      title: 'With Siri,',
      description: 'you can easily ask for directions, make a call, or check your schedule — all without having to fish your iPhone out of your pocket. And with Apple Intelligence, you can now communicate with Siri more naturally than ever.',
    },
  },
  {
    id: 'connectivity',
    label: 'Connectivity',
    image: 'https://www.apple.com/v/airpods-pro/r/images/overview/magical/connectivity_endframe__c1c58umoj7au_large.jpg',
    alt: 'iPhone 17 Pro, Connectivity feature on screen, AirPods Pro 3 and MagSafe Charging Case (USB-C)',
    caption: {
      title: 'To set up AirPods Pro 3,',
      description: 'just place them next to your iPhone and follow the onscreen prompts. Use Automatic Switching to have your AirPods seamlessly connect to whichever device you\'re listening to. All you have to do is press play.',
    },
  },
];

const callouts = [
  {
    icon: 'https://www.apple.com/v/airpods-pro/r/images/overview/magical/icon_notifications__dz0hl8mc152e_large.png',
    title: 'Announce Notifications.',
    description: 'Siri can read out messages and alerts as they arrive, and you can respond with just your voice. With Siri Interactions, you can even use intuitive head gestures — like a nod or a shake — to answer or ignore calls and texts.',
  },
  {
    icon: 'https://www.apple.com/v/airpods-pro/r/images/overview/magical/icon_audio_sharing__bk0bzzrjku1y_large.png',
    title: 'Audio Sharing.',
    description: 'Easily share what you\'re watching or listening to with a friend. Just bring their AirPods near the iPhone, iPad, or Apple TV you\'re connected to. And voilà.',
  },
];

export default function MagicExperience() {
  const [activeTab, setActiveTab] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);
  const eyebrowRef = useRef<HTMLHeadingElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const copyRef = useRef<HTMLParagraphElement>(null);
  const tabsRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const calloutsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header animation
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

      // Tabs animation
      gsap.from(tabsRef.current, {
        opacity: 0,
        y: 20,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: tabsRef.current,
          start: 'top 85%',
        },
      });

      // Content animation
      gsap.from(contentRef.current, {
        opacity: 0,
        scale: 0.95,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: contentRef.current,
          start: 'top 80%',
        },
      });

      // Callouts staggered animation
      gsap.from('.callout-item', {
        opacity: 0,
        y: 40,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: calloutsRef.current,
          start: 'top 85%',
        },
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-white py-16 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="text-center mb-12 sm:mb-16 lg:mb-20">
          <h2
            ref={eyebrowRef}
            className="text-sm sm:text-base font-semibold text-orange-600 uppercase tracking-wider mb-3 sm:mb-4"
          >
            Experience
          </h2>
          <h3
            ref={headlineRef}
            className="text-4xl sm:text-5xl lg:text-7xl font-bold text-gray-900 mb-6 sm:mb-8"
          >
            Magic to your ears.
          </h3>
          <p
            ref={copyRef}
            className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed"
          >
            AirPods Pro 3 are packed with features that make even the simplest
            moments seem extraordinary. From the all-new Live Translation
            feature to superconvenient camera control, there's so much more to
            AirPods than meets the ear.
          </p>
        </div>

        {/* Tab Content */}
        <div ref={contentRef} className="mb-16 sm:mb-20 lg:mb-24">
          <div className="relative bg-white rounded-3xl overflow-hidden">
            {/* Content Area */}
            <div className="relative  min-h-[400px] sm:min-h-[500px] lg:min-h-[600px] flex items-center justify-center p-8 sm:p-12 lg:p-16">
              {tabs.map((tab, index) => (
                <div
                  key={tab.id}
                  className={`absolute  inset-0 transition-opacity duration-500 ${
                    activeTab === index ? 'opacity-100' : 'opacity-0 pointer-events-none'
                  }`}
                >
                  {tab.id === 'siri' ? (
                    // Siri special content
                    <div className="flex items-center justify-center h-full">
                      <p className="text-4xl sm:text-5xl lg:text-7xl font-bold text-center px-8">
                        <span className="bg-linear-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent">
                          Hey Siri
                        </span>
                        <span className="text-gray-400">, </span>
                        <span className="text-gray-900">when is LAFC's next game?</span>
                      </p>
                    </div>
                  ) : (
                    // Image content
                    tab.image && (
                      <div className="relative  w-full h-full">
                        <Image
                          src={tab.image}
                          alt={tab.alt || ''}
                          fill
                          className="object-contain"
                          unoptimized
                        />
                      </div>
                    )
                  )}
                </div>
              ))}
            </div>

            {/* Note (for Live Translation) */}
            {tabs[activeTab].note && (
              <div className="px-8 sm:px-12 lg:px-16 pb-6 sm:pb-8">
                <p className="text-xs sm:text-sm text-gray-500 text-center">
                  {tabs[activeTab].note}
                </p>
              </div>
            )}

            {/* Tab Navigation - Below Image */}
            <div ref={tabsRef} className="pb-6 sm:pb-8">
              <div className="flex justify-center">
                <div className="inline-flex bg-gray-100 rounded-full p-1">
                  {tabs.map((tab, index) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(index)}
                      className={`px-3 sm:px-4 lg:px-5 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-300 ${
                        activeTab === index
                          ? 'bg-black text-white shadow-lg'
                          : 'text-gray-700 hover:text-gray-900'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Caption */}
            <div className="bg-white px-8 sm:px-12 lg:px-16 py-8 sm:py-10 lg:py-12">
              <div className="max-w-4xl mx-auto">
                <h4 className="text-xl sm:text-2xl lg:text-3xl font-semibold text-gray-900 mb-4">
                  {tabs[activeTab].caption.title}
                </h4>
                <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
                  {tabs[activeTab].caption.description}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Callouts */}
        <div ref={calloutsRef} className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10 lg:gap-12">
            {callouts.map((callout, index) => (
              <div
                key={index}
                className="callout-item bg-white rounded-2xl p-6 sm:p-8 border border-gray-200"
              >
                <div className="mb-6">
                  <Image
                    src={callout.icon}
                    alt=""
                    width={48}
                    height={48}
                    className="w-12 h-12 sm:w-14 sm:h-14"
                    unoptimized
                  />
                </div>
                <h5 className="text-lg sm:text-xl font-semibold text-gray-900 mb-3 sm:mb-4">
                  {callout.title}
                </h5>
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                  {callout.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
