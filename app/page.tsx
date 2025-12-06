"use client";

import React from 'react';
import Link from 'next/link';
import PixelBlast from '@/components/PixelBlast';
import { ArrowRight, Cpu, Network, Lock } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="relative w-full min-h-screen bg-midnight text-white overflow-hidden font-mono selection:bg-poly selection:text-white flex flex-col items-center justify-center">
      
      {/* Background Layer - Idle State */}
      <div className="absolute inset-0 z-0">
        <PixelBlast
          variant="square"
          pixelSize={4} 
          color="#acb1ff" 
          edgeFade={0.6} 
          patternScale={1.4}
          patternDensity={1} 
          speed={3} 
          pixelSizeJitter={0.5} 
          enableRipples={true}
          rippleSpeed={0.2}
          rippleThickness={0.05}
        />
      </div>

      {/* Main Content */}
      <main className="relative z-10 text-center px-4 max-w-4xl mx-auto space-y-10">
        
        {/* Brand/Logo */}
        <div className="space-y-6 animate-in fade-in blur-in duration-1000">
           <div className="inline-flex items-center gap-2 px-3 py-1 border border-white/10 bg-white/5 backdrop-blur-md text-xs tracking-widest text-gray-400">
             <span className="w-1.5 h-1.5 bg-emerald-500 animate-pulse"/> SYSTEM OPERATIONAL
           </div>
           
           <div className="space-y-2">
             <h1 className="text-6xl md:text-9xl font-bold tracking-tighter text-white">
               CELL OS
             </h1>
             <p className="text-xl md:text-3xl text-gray-400 tracking-wide font-light">
               AUTONOMOUS POLYMARKET TRADER
             </p>
           </div>
        </div>

        {/* Feature Grid (Mini) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-500 animate-in slide-in-from-bottom-5 fade-in duration-1000 delay-300">
          <div className="flex flex-col items-center gap-3 p-6 border border-white/5 bg-white/5 hover:bg-white/20 hover-flash backdrop-blur-sm">
             <Cpu className="w-6 h-6 text-white" />
             <span className="tracking-widest">ELIZA OS CORE</span>
          </div>
          <div className="flex flex-col items-center gap-3 p-6 border border-white/5 bg-white/5 hover:bg-white/20 hover-flash backdrop-blur-sm">
             <Network className="w-6 h-6 text-white" />
             <span className="tracking-widest">ADJ.NEWS FEED</span>
          </div>
          <div className="flex flex-col items-center gap-3 p-6 border border-white/5 bg-white/5 hover:bg-white/20 hover-flash backdrop-blur-sm">
             <Lock className="w-6 h-6 text-white" />
             <span className="tracking-widest">SAFE CUSTODY</span>
          </div>
        </div>

        {/* CTA */}
        <div className="pt-12 animate-in slide-in-from-bottom-5 fade-in duration-1000 delay-500">
           <Link href="/dashboard" className="group relative inline-flex items-center gap-3 px-10 py-5 bg-white text-midnight font-bold hover:bg-[#4F46E5] hover:text-white hover-flash text-lg">
             INITIALIZE TERMINAL
             <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
           </Link>
        </div>

      </main>

      {/* Footer / Version */}
      <footer className="absolute bottom-8 text-xs text-gray-600 tracking-[0.2em] uppercase">
        Infrastructure for Probability Layers
      </footer>

    </div>
  );
}
