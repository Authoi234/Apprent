'use client';

import { Images } from '../../constants';
import Image, { StaticImageData } from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState, useCallback } from 'react';
import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaTelegram,
  FaTwitter,
} from 'react-icons/fa6';
import { TbBrandYoutubeFilled } from "react-icons/tb";
import bb1 from '../../assets/bb1.jpg';
import bb2 from '../../assets/bb2.jpg';
import bb3 from '../../assets/bb3.jpg';

interface Slide {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  image: StaticImageData;
}

const slides: Slide[] = [
  {
    id: 1,
    title: 'WELCOME TO APPRENT',
    subtitle: 'Expert Guidance for your next Destination',
    description:
      'Trust us to guide you with integrity, professionalism and a genuine commitment to your success.',
    image: bb1,
  },
  {
    id: 2,
    title: 'STEP-BY-STEP GUIDANCE',
    subtitle: 'Step-by-Step Guidance for Visa Success.',
    description:
      'We are more than consultant; we are partners in your journey to a new chapter with ease.',
    image: bb2,
  },
  {
    id: 3,
    title: 'GET CONFIDENCE',
    subtitle: 'Navigate Your Visa Process with Confidence.',
    description:
      'Let us help turn your dreams into reality with our trusted expertise and personalized support.',
    image: bb3,
  },
];

const socialLinks = [
  { href: 'https://www.facebook.com/zozothemes', Icon: FaFacebook, hover: 'hover:text-[#0866FF]' },
  { href: 'https://www.twitter.com/zozothemes', Icon: FaTwitter, hover: 'hover:text-[#1da1f2]' },
  { href: 'https://www.instagram.com/zozothemes', Icon: FaInstagram, hover: 'hover:text-[#FF0069]' },
  { href: 'https://www.linkedin.com/zozothemes', Icon: FaLinkedin, hover: 'hover:text-[#0A66C2]' },
  { href: 'https://t.me/zozothemes', Icon: FaTelegram, hover: 'hover:text-[#26A5E4]' },
  { href: 'https://www.youtube.com/zozothemes', Icon: TbBrandYoutubeFilled, hover: 'hover:text-[#FF0000]' },
];

export default function MorphingSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const router = useRouter();
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const nextSlide = useCallback(() => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
      setIsTransitioning(false);
    }, 300); 
  }, [isTransitioning]);

  // Auto‑play – always on
  useEffect(() => {
    intervalRef.current = setInterval(nextSlide, 5000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [nextSlide]);

  const slide = slides[currentSlide];

  return (
    <div className="relative w-full h-[88.9vh] overflow-hidden bg-black">
      
      <div className="absolute inset-0 bg-gradient-to-br from-black/30 via-black/10 to-transparent z-0" />

      <div className="flex h-full z-10 relative">
        {/* Left: social bar */}
        <div className="flex flex-col items-center justify-center gap-y-4 text-white pl-8">
          <div className="flex flex-col items-center gap-y-9">
            <h3 className="uppercase rotate-90 tracking-wide font-bold">Follow Us</h3>
            <span className="w-[1.2px] h-[40px] bg-white" />
          </div>
          <div className="flex flex-col gap-3">
            {socialLinks.map(({ href, Icon, hover }) => (
              <Link key={href} href={href} target="_blank">
                <Icon
                  size={20}
                  className={`text-gray-600 transition-colors duration-300 ease-in-out ${hover}`}
                />
              </Link>
            ))}
          </div>
        </div>

        <div className="flex-1 flex items-center justify-center">
          <div className="flex flex-col gap-y-6 max-w-xl ml-10">
            <span className="uppercase text-2xl text-primary font-bold flex items-center gap-x-2">
              <Image
                src={Images.logoIconBgLess.src}
                alt="Logo"
                width={30}
                height={30}
              />
              <p>{slide.title}</p>
            </span>

            <h1 className="text-5xl sm:text-6xl font-bold text-white font-inter leading-tight">
              {slide.subtitle}
            </h1>

            <p className="text-white font-medium text-lg leading-relaxed">
              {slide.description}
            </p>

            <button
              onClick={() => router.push('/appointment')}
              className="text-lg w-48 uppercase h-12 font-inter font-medium bg-primary hover:bg-primary/90 transition-colors"
            >
              Book Appointment
            </button>
          </div>
        </div>

        <div className="relative w-1/2 h-full overflow-hidden">
          <div
            className={`absolute inset-0 transition-all duration-300 ease-out ${
              isTransitioning ? 'scale-110 opacity-0' : 'scale-100 opacity-50'
            }`}
          >
            <Image
              src={slide.image}
              alt={slide.title}
              fill
              priority={currentSlide === 0}
              sizes="50vw"
              className="object-cover"
              quality={80}
              placeholder="blur"
            />
          </div>
        </div>
      </div>
    </div>
  );
}