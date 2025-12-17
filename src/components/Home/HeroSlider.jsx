// src/components/HeroSlider.jsx
import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, EffectFade } from 'swiper/modules';
import { ArrowRight } from 'lucide-react';

// Import Swiper styles (Ensure these are imported in your global CSS or main.jsx)
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade'; 

// --- SLIDE DATA (स्लाइड डेटा) ---
const slides = [
  { 
    title: 'Digital Banking for the Modern Era', 
    subtitle: 'Manage your corporate finances effortlessly and securely.', 
    cta: 'Explore Features',
    href: '/features',
    bgImage: "url('/images/hero-bg-1.webp')", 
  },
  { 
    title: 'Seamless Global Payments', 
    subtitle: 'Execute international transfers with competitive rates and speed.', 
    cta: 'Start a Transfer',
    href: '/transfers',
    bgImage: "url('/images/hero-bg-2.webp')", 
  },
  { 
    title: 'Unlocking Corporate Growth Potential', 
    subtitle: 'Access tailored funding solutions and robust financial insights.', 
    cta: 'Get Funding',
    href: '/funding',
    bgImage: "url('/images/hero-bg-3.webp')", 
  },
];

const HeroSlider = () => {
  return (

    <div className="relative w-full h-[calc(100vh-76px)]"> 
      <Swiper
        modules={[Autoplay, Pagination, EffectFade]}
        effect="fade" 
        spaceBetween={0}
        slidesPerView={1}
        loop={true}
        autoplay={{
          delay: 5000, 
          disableOnInteraction: false,
        }}
        pagination={{ clickable: true }}
        className="mySwiper w-full h-full"
        
        // Swiper Animation Hook
        onSlideChange={(swiper) => {
            const activeSlide = swiper.slides[swiper.activeIndex];
            const content = activeSlide.querySelector('.slide-content');
            if (content) {
                content.classList.remove('animate-in');
                void content.offsetWidth; 
                content.classList.add('animate-in');
            }
        }}
        onSwiper={(swiper) => {
            setTimeout(() => {
                const initialSlide = swiper.slides[swiper.activeIndex];
                const content = initialSlide.querySelector('.slide-content');
                if (content) {
                    content.classList.add('animate-in');
                }
            }, 50);
        }}
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div 
              className="w-full h-full relative flex items-center justify-center bg-gray-900 bg-cover bg-center transition-all duration-1000"
              style={{ backgroundImage: slide.bgImage }}
            >
              {/* Dark Overlay for Premium Contrast */}
              <div className="absolute inset-0 bg-dark/60 transition-opacity duration-1000"></div> 
              
              {/* Content Container: text-left ensures all content starts from the left */}
              <div 
                className="container mx-auto px-4 text-white z-10 slide-content 
                           text-left max-w-5xl"
              >
                 {/* Heading */}
                 <h2 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold mb-4 font-heading leading-snug">
                  {slide.title}
                </h2>
                
                {/* Subtitle: No mx-auto needed, as the parent is already left-aligned */}
                <p className="text-lg lg:text-xl mb-10 font-sans max-w-3xl">
                  {slide.subtitle}
                </p>
                
                {/* CTA Button: Left aligned automatically by parent text-left */}
                <a
                    href={slide.href}
                    className="inline-flex items-center space-x-2 btn-primary" 
                >
                    <span>{slide.cta}</span>
                    <ArrowRight className="w-5 h-5 ml-2" />
                </a>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default HeroSlider;