"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from 'next/image';
import { motion, useMotionValue, useTransform } from "framer-motion";

type Slide = {
  title: string;
  subtitle: string;
  img: string;
  ctaPrimary: string;
  ctaSecondary: string;
};

const slides: Slide[] = [
  {
    img: "/house.jpg",
    title: "Expert Estate Management & Property Consultancy",
    subtitle:
      "We manage lands, properties, and estates with precision, connecting clients to valuable real estate opportunities.",
    ctaPrimary: "Get Started",
    ctaSecondary: "Learn More",
  },
  {
    img: "/agric.jpg",
    title: "Complete Agriculture & Construction Solutions",
    subtitle:
      "From agriculture to construction, we deliver quality equipment, reliable services, and sustainable solutions.",
    ctaPrimary: "View Analytics",
    ctaSecondary: "See Case Studies",
  },
  {
    img: "/oil.jpg",
    title: "Trusted Across Multiple Industries",
    subtitle:
      "Our expertise spans oil & gas, building, and general merchandise, ensuring excellence across every industry we serve.",
    ctaPrimary: "Meet Our Team",
    ctaSecondary: "Schedule Consultation",
  },
];

const HeroSlider: React.FC = () => {
  const [current, setCurrent] = useState(0);
  const [gyroEnabled, setGyroEnabled] = useState(false);
  const [showPermissionButton, setShowPermissionButton] = useState(false);

  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Motion values
  const motionX = useMotionValue(0.5);
  const motionY = useMotionValue(0.5);

  const xTransform = useTransform(motionX, [0, 1], ["-20px", "20px"]);
  const yTransform = useTransform(motionY, [0, 1], ["-20px", "20px"]);

  const goToSlide = (n: number) => {
    setCurrent((prev) => (n + slides.length) % slides.length);
  };

  const nextSlide = () => goToSlide(current + 1);
  const prevSlide = () => goToSlide(current - 1);

  useEffect(() => {
    startSlider();
    return () => stopSlider();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [current]);

  const startSlider = () => {
    stopSlider();
    intervalRef.current = setInterval(nextSlide, 5000);
  };

  const stopSlider = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
  };

  // Mouse move parallax
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { clientX, clientY, currentTarget } = e;
    const { width, height, left, top } = currentTarget.getBoundingClientRect();

    motionX.set((clientX - left) / width);
    motionY.set((clientY - top) / height);
  };

  // Detect iOS Safari (needs permission)
  useEffect(() => {
    const ua = navigator.userAgent.toLowerCase();
    const isIOS = /iphone|ipad|ipod/.test(ua);
    const isSafari = /^((?!chrome|android).)*safari/i.test(navigator.userAgent);

    if (isIOS && isSafari && (window.DeviceOrientationEvent as unknown as { requestPermission?: () => Promise<string> })?.requestPermission) {
      setShowPermissionButton(true);
    } else {
      enableGyro(); // Android + desktop fallback → auto enable
    }
  }, []);

  // Ask for permission on iOS
  const requestPermission = async () => {
    try {
      const permission = await (DeviceOrientationEvent as unknown as { requestPermission: () => Promise<string> }).requestPermission();
      if (permission === "granted") {
        enableGyro();
        setShowPermissionButton(false);
      }
    } catch (err) {
      console.warn("Motion permission denied:", err);
    }
  };

  // Enable gyro parallax
  const enableGyro = () => {
    const handleOrientation = (event: DeviceOrientationEvent) => {
      if (event.gamma !== null && event.beta !== null) {
        const x = (event.gamma + 45) / 90;
        const y = event.beta / 90;

        motionX.set(Math.min(Math.max(x, 0), 1));
        motionY.set(Math.min(Math.max(y, 0), 1));
      }
    };

    window.addEventListener("deviceorientation", handleOrientation, true);
    setGyroEnabled(true);
  };

  return (
    <div className="hero-slider" onMouseMove={handleMouseMove}>
      {/* Show enable button on iOS Safari */}
      {showPermissionButton && (
        <div className="motion-permission">
          <button onClick={requestPermission} className="motion-btn">
            Enable Motion Effects
          </button>
        </div>
      )}

      {slides.map((slide, index) => (
        <motion.section
          key={index}
          className="hero"
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{
            opacity: index === current ? 1 : 0,
            scale: index === current ? 1 : 1.05,
          }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          style={{ pointerEvents: index === current ? "auto" : "none" }}
        >
          <motion.div className="hero-bg" style={{ x: xTransform, y: yTransform }}>
            <img src={slide.img} alt={slide.title} />
          </motion.div>

          <motion.div
            className="hero-content"
            initial={{ opacity: 0, y: 50 }}
            animate={
              index === current ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }
            }
            transition={{ duration: 0.6, ease: "easeOut" }}

          >
            <h4 className="welcome-text">Welcome Excellence</h4>
            <h1 className="hero-title">{slide.title}</h1>
            <p className="hero-subtitle">{slide.subtitle}</p>
            <div className="cta-buttons">
              <a href="#" className="cta-primary">{slide.ctaPrimary}</a>
              <a href="#" className="cta-secondary">{slide.ctaSecondary}</a>
            </div>
          </motion.div>
        </motion.section>
      ))}



      {/* Dots */}
      <div className="slider-controls">
        {slides.map((_, index) => (
          <div
            key={index}
            className={`slider-dot ${index === current ? "active" : ""}`}
            onClick={() => goToSlide(index)}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroSlider;
