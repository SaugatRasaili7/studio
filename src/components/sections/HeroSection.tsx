"use client";

import dynamic from 'next/dynamic';
import { Suspense } from 'react';
import { Button } from '../ui/button';
import { ArrowDown } from 'lucide-react';
import Link from 'next/link';

const ThreeCanvas = dynamic(() => import('@/components/ThreeCanvas').then(mod => mod.ThreeCanvas), {
  ssr: false,
});

export function HeroSection() {
  return (
    <section id="home" className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Suspense fallback={<div className="w-full h-full bg-background" />}>
          <ThreeCanvas />
        </Suspense>
      </div>
      <div className="relative z-10 text-center text-white p-4">
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black uppercase font-headline tracking-tighter text-glow">
          Saugat Rasaili
        </h1>
        <p className="mt-4 text-lg md:text-xl lg:text-2xl max-w-3xl mx-auto text-foreground/80">
          Creative Developer & 3D Enthusiast Crafting Immersive Digital Experiences
        </p>
        <Link href="#projects" passHref>
          <Button size="lg" className="mt-8 bg-accent text-accent-foreground hover:bg-accent/90 animate-float">
            View My Work <ArrowDown className="ml-2 h-5 w-5" />
          </Button>
        </Link>
      </div>
    </section>
  );
}
