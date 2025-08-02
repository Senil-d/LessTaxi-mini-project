'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';

const images = [
  '/hero1.jpg',
  '/hero2.jpg',
  '/hero3.jpg',
]; 

export default function HeroSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Change image every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex(prev => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative w-full h-[70vh] overflow-hidden">
      {/* Image carousel */}
      {images.map((img, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentIndex ? 'opacity-100 z-10' : 'opacity-0 z-0'
          }`}
        >
          <Image
            src={img}
            alt={`Slide ${index}`}
            fill
            className="object-cover"
            priority={index === 0}
          />
        </div>
      ))}
    </section>
  );
}
