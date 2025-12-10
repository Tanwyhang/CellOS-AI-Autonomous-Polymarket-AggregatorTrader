import React from 'react';
import Link from 'next/link';
import PixelBlast from '@/components/PixelBlast';
import Marquee from '@/components/layout/Marquee';
import { ArrowRight, Cpu, Network, Lock } from 'lucide-react';
import { TokenIcon } from '@web3icons/react/dynamic';

export default function LandingPage() {
  const chains = [
    'eth',
    'sol',
    'arb',
    'bnb',
    'cro',
    'matic',
    'btc',
    'op',
    'avax',
    'near',
    'metis',
  ];

  return (
    <div className="relative w-full min-h-screen bg-midnight text-white overflow-hidden font-mono selection:bg-poly selection:text-white flex flex-col items-center justify-center">
      {/* Background Layer */}
      <div className="absolute inset-0 z-0">
        <PixelBlast
          variant="square"
          pixelSize={1}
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
      <main className="relative z-10 text-center px-4 max-w-4xl mx-auto space-y-10 w-full flex flex-col items-center mt-48">
        {/* Brand/Logo */}
        <div className="space-y-6">
          <div className="space-y-2">
            <h1 className="text-6xl md:text-9xl font-bold tracking-tighter text-white">
              Cell OS
            </h1>
            <p className="text-lg text-gray-400 tracking-wide font-light">
              RAG Polymarket AI Agent + LI.FI Infra. Trusted by 100k+ users.
            </p>
          </div>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-500 w-full">
          <a
            href="https://docs.elizaos.ai/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center gap-3 p-3 border border-white/5 bg-white/5 hover:bg-white/20 hover-flash backdrop-blur-sm transition-all duration-300 group cursor-pointer"
          >
            <Cpu className="w-6 h-6 text-white group-hover:scale-110 transition-transform" />
            <span className="tracking-widest group-hover:text-white transition-colors">./ELIZA_OS AI</span>
          </a>
          <a
            href="https://docs.adj.news/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center gap-3 p-3 border border-white/5 bg-white/5 hover:bg-white/20 hover-flash backdrop-blur-sm transition-all duration-300 group cursor-pointer"
          >
            <Network className="w-6 h-6 text-white group-hover:scale-110 transition-transform" />
            <span className="tracking-widest group-hover:text-white transition-colors">./ADJ.News Driven</span>
          </a>
          <a
            href="https://docs.safe.global/home/what-is-safe"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center gap-3 p-3 border border-white/5 bg-white/5 hover:bg-white/20 hover-flash backdrop-blur-sm transition-all duration-300 group cursor-pointer"
          >
            <Lock className="w-6 h-6 text-white group-hover:scale-110 transition-transform" />
            <span className="tracking-widest group-hover:text-white transition-colors">./SAFE_Vault</span>
          </a>
        </div>

        {/* Primary CTA */}
        <div className="pt-12">
          <Link
            href="/dashboard"
            className="group relative inline-flex items-center gap-3 px-20 py-4 bg-white text-midnight font-bold hover:bg-[#4F46E5] hover:text-white hover-flash text-lg transition-colors duration-300"
          >
            ./Dashboard
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
          </Link>
        </div>

        {/* Additional Buttons */}
        <div className="flex space-x-4">
          <Link
            href="/community"
            className="group relative inline-flex items-center gap-3 px-8 py-4 bg-white/5 backdrop-blur-md border border-white/10 text-white font-medium hover:bg-white/20 hover-flash text-base transition-all duration-300"
          >
            ./Community
          </Link>
          <Link
            href="/whitepaper"
            className="group relative inline-flex items-center gap-3 px-8 py-4 bg-white/5 backdrop-blur-md border border-white/10 text-white font-medium hover:bg-white/20 hover-flash text-base transition-all duration-300"
          >
            ./Whitepaper
          </Link>
        </div>

        {/* Marquee Section */}
        <div className="mt-20 w-full max-w-screen-xl mx-auto px-4">
          <p className="text-center text-gray-400 mb-6 text-sm tracking-widest uppercase">
            Polymarket AI Accessible from 60+ Chains
          </p>
          <div className="w-full relative">
            <Marquee
              fade={true}
              pauseOnHover={true}
              className="py-4"
              speed={30}
            >
              {chains.map((symbol) => (
                <div key={symbol} className="mx-6 flex items-center justify-center grayscale hover:grayscale-0 transition-all duration-500 opacity-50 hover:opacity-100 hover:scale-110">
                  <TokenIcon
                    symbol={symbol}
                    size={64}
                    variant="branded"
                    className="flex-shrink-0"
                  />
                </div>
              ))}
            </Marquee>
          </div>
        </div>
      </main>
    </div>
  );
}

