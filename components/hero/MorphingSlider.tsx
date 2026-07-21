'use client';

import { Images } from '../../constants/index';
import Image, { StaticImageData } from 'next/image';
import Link from 'next/link';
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

const DrawOutlineButton = ({ children, ...rest }) => {
  return (
    <button
      {...rest}
      className="group relative px-4 py-2 font-medium cursor-pointer text-lg w-58.25 uppercase h-13.75 font-inter  bg-[#307cf6] hover:bg-[#0e4394]  text-slate-100 transition-colors  hover:text-indigo-300"
    >
      <span>{children}</span>

      {/* TOP */}
      <span className="absolute left-0 top-0 h-[2px] w-0 bg-indigo-300 transition-all duration-100 group-hover:w-full" />

      {/* RIGHT */}
      <span className="absolute right-0 top-0 h-0 w-[2px] bg-indigo-300 transition-all delay-100 duration-100 group-hover:h-full" />

      {/* BOTTOM */}
      <span className="absolute bottom-0 right-0 h-[2px] w-0 bg-indigo-300 transition-all delay-200 duration-100 group-hover:w-full" />

      {/* LEFT */}
      <span className="absolute bottom-0 left-0 h-0 w-[2px] bg-indigo-300 transition-all delay-300 duration-100 group-hover:h-full" />
    </button>
  );
};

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
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const nextSlide = useCallback(() => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
      setIsTransitioning(false);
    }, 300);
  }, [isTransitioning]);

  useEffect(() => {
    intervalRef.current = setInterval(nextSlide, 5000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [nextSlide]);

  const slide = slides[currentSlide];

  return (
    <div
      className="w-full min-h-screen bg-cover bg-center bg-no-repeat bg-black"
      style={{ backgroundImage: "url('https://wordpress.zozothemes.com/hegira/wp-content/uploads/sites/21/2024/05/shape-15.png')" }}
    >
      <div className="flex w-full z-10 " style={{ backgroundColor: "rgba(0, 0, 0, 0.8)" }}>
        {/* Left: social bar */}
        <div className="flex flex-col items-center justify-center gap-y-2 text-white pl-2">
          <div className="flex flex-col items-center gap-y-9">
            <h3 className="uppercase rotate-90 tracking-wide font-bold">Follow Us</h3>
            <span className="w-px h-13.75 bg-white" />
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

        {/* Center content */}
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
            <div
              className=""
            >
              <DrawOutlineButton>
                <Link href={"/appointment"} >
                  Book Appointment
                </Link>
              </DrawOutlineButton>
            </div>
          </div>
        </div>

        {/* Right slide image */}
        <div className="relative w-1/2 min-h-screen overflow-hidden">
          <div
            className={`absolute inset-0 transition-all duration-300 ease-out ${isTransitioning ? 'scale-110 opacity-0' : 'scale-100 '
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