'use client';

import { useEffect } from 'react';
import dynamic from 'next/dynamic';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Hero from '@/components/sections/Hero';

const Journey = dynamic(() => import('@/features/about/components/Journey'));
const About = dynamic(() => import('@/features/about/components/About'));
const ServicesSection = dynamic(() => import('@/features/services/components/ServicesSection'));
const Contact = dynamic(() => import('@/features/contact/components/Contact'));

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  useEffect(() => {
    // Refresh ScrollTrigger on mount
    ScrollTrigger.refresh();

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <>
      <Hero />
      <Journey />
      <About />
      <ServicesSection />
      <Contact />
    </>
  );
}
