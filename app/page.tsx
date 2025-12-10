import React from 'react';
import Link from 'next/link';
import PixelBlast from '@/components/PixelBlast';
import Marquee from '@/components/layout/Marquee';
import { ArrowRight, Bot, Zap, Shield, ChevronRight } from 'lucide-react';
import { TokenIcon } from '@web3icons/react/dynamic';

export default function LandingPage() {
  const chains = [
    'eth', 'sol', 'arb', 'bnb', 'cro',
    'matic', 'btc', 'op', 'avax', 'near', 'metis',
  ];

  return (
    <div className="relative w-full min-h-screen bg-midnight text-white overflow-hidden font-sans selection:bg-poly selection:text-white flex flex-col">
      {/* Background - kept subtle as requested */}
      <div className="absolute inset-0 z-0">
        <PixelBlast
          variant="square"
          pixelSize={1}
          color="#acb1ff"
          edgeFade={0.3}
          patternScale={0.8}
          patternDensity={1.2}
          speed={2}
          pixelSizeJitter={0.3}
          enableRipples={true}
          rippleSpeed={0.15}
          rippleThickness={0.05}
        />
      </div>

      <main className="relative z-10 w-full flex-grow flex flex-col items-center pt-32 pb-20 px-4 md:px-6">
        
        {/* HERO SECTION */}
        <div className="max-w-5xl mx-auto w-full text-center space-y-8 mb-24">
          
          {/* Eyebrow Badge */}
          <div className="flex justify-center">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md text-xs md:text-sm font-medium text-gray-300">
              <span className="flex h-2 w-2 rounded-full bg-[#acb1ff] animate-pulse"></span>
              Powered by ElizaOS + LI.FI Infrastructure
            </div>
          </div>

          {/* Headlines */}
          <div className="space-y-6">
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white leading-[1.1]">
              Autonomous AI Trading <br className="hidden md:block"/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">
                for Polymarket
              </span>
            </h1>
            <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto font-light leading-relaxed">
              Leverage RAG-powered agents to execute precise, non-custodial trades across 60+ chains. The terminal for the next generation of prediction markets.
            </p>
          </div>

          {/* CTA Group */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link
              href="/dashboard"
              className="group relative inline-flex items-center justify-center gap-2 px-8 py-3.5 min-w-[180px] bg-white text-midnight font-bold rounded-lg hover:bg-[#acb1ff] hover:text-midnight transition-colors duration-200"
            >
              Launch Terminal
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/whitepaper"
              className="group inline-flex items-center justify-center gap-2 px-8 py-3.5 min-w-[180px] bg-white/5 border border-white/10 text-white font-medium rounded-lg hover:bg-white/10 transition-colors backdrop-blur-sm"
            >
              Read Whitepaper
            </Link>
          </div>
        </div>

        {/* SOCIAL PROOF SECTION */}
        <div className="w-full max-w-7xl mx-auto mb-32 space-y-8">
          <p className="text-center text-sm font-medium text-gray-500 tracking-widest uppercase">
            Trusted Execution Across 60+ Networks
          </p>
          
          <div className="w-full relative py-8 border-y border-white/5 bg-white/[0.02] backdrop-blur-sm">
             <Marquee
              fade={true}
              pauseOnHover={true}
              className="py-2"
              speed={40}
            >
              {chains.map((symbol) => (
                <div key={symbol} className="mx-8 flex items-center justify-center opacity-40 hover:opacity-100 transition-opacity duration-300 grayscale hover:grayscale-0">
                  <TokenIcon
                    symbol={symbol}
                    size={48}
                    variant="branded"
                    className="flex-shrink-0"
                  />
                </div>
              ))}
            </Marquee>
          </div>
        </div>

        {/* FEATURE GRID */}
        <div className="w-full max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Feature 1 */}
          <div className="group p-8 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-white/20 transition-all duration-300 backdrop-blur-md flex flex-col h-full">
            <div className="w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center mb-6 border border-white/10 group-hover:bg-white/10 transition-colors">
              <Bot className="w-6 h-6 text-[#acb1ff]" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">AI-Native Execution</h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-6 flex-grow">
              Built on ElizaOS, our agents utilize RAG pipelines to analyze market sentiment and execute trades with sub-second latency.
            </p>
            <div className="flex items-center text-xs font-medium text-gray-500 uppercase tracking-wider gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
              Active
            </div>
          </div>

          {/* Feature 2 */}
          <div className="group p-8 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-white/20 transition-all duration-300 backdrop-blur-md flex flex-col h-full">
            <div className="w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center mb-6 border border-white/10 group-hover:bg-white/10 transition-colors">
              <Zap className="w-6 h-6 text-[#acb1ff]" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Instant Settlement</h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-6 flex-grow">
              Powered by LI.FI's advanced aggregation stack for the best rates and fastest routes across all major L1s and L2s.
            </p>
             <div className="flex items-center text-xs font-medium text-gray-500 uppercase tracking-wider gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
              Active
            </div>
          </div>

          {/* Feature 3 */}
          <div className="group p-8 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-white/20 transition-all duration-300 backdrop-blur-md flex flex-col h-full">
            <div className="w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center mb-6 border border-white/10 group-hover:bg-white/10 transition-colors">
              <Shield className="w-6 h-6 text-[#acb1ff]" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Non-Custodial Vaults</h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-6 flex-grow">
              Your assets never leave your control. Integrated with Safe Protocol for multisig security and programmable permissions.
            </p>
             <div className="flex items-center text-xs font-medium text-gray-500 uppercase tracking-wider gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
              Audited
            </div>
          </div>
          
        </div>

      </main>

      {/* FOOTER */}
      <footer className="w-full border-t border-white/5 bg-black/20 backdrop-blur-xl py-8 mt-auto z-10">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            © 2024 Cell OS. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm font-medium text-gray-400">
             <Link href="/privacy" className="hover:text-white transition-colors">Privacy</Link>
             <Link href="/terms" className="hover:text-white transition-colors">Terms</Link>
             <Link href="https://twitter.com" target="_blank" className="hover:text-white transition-colors">Twitter</Link>
             <Link href="https://github.com" target="_blank" className="hover:text-white transition-colors">GitHub</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
