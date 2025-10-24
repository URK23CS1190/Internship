import React from 'react';
import { Button } from './ui/button';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface HomeProps {
  onSectionChange: (section: string) => void;
}

export function Home({ onSectionChange }: HomeProps) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center relative px-4">
      {/* Hero Section */}
      <div className="text-center max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-6xl md:text-8xl font-bold mb-4 bg-gradient-to-r from-green-400 via-teal-400 to-green-400 bg-clip-text text-transparent animate-pulse">
            EcoSight
          </h1>
          <div className="w-32 h-1 bg-gradient-to-r from-green-400 to-teal-400 mx-auto rounded-full glow-green mb-6"></div>
        </div>
        
        <p className="text-xl md:text-2xl text-gray-300 mb-12 leading-relaxed">
          Make your campus greener, one choice at a time 🌱
        </p>
        
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
          <Button
            onClick={() => onSectionChange('rules')}
            size="lg"
            className="bg-gradient-to-r from-green-500 to-teal-500 hover:from-green-600 hover:to-teal-600 text-black font-semibold px-8 py-4 rounded-full glow-green transform hover:scale-105 transition-all duration-300"
          >
            Get Started ✨
          </Button>
          
          <Button
            onClick={() => onSectionChange('scanner')}
            variant="outline"
            size="lg"
            className="border-green-400 text-green-400 hover:bg-green-500/10 px-8 py-4 rounded-full font-semibold transform hover:scale-105 transition-all duration-300"
          >
            Scan Waste 📱
          </Button>
        </div>
      </div>

      {/* Feature Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        <div className="bg-card/50 backdrop-blur-sm border border-green-500/20 rounded-2xl p-6 text-center hover:border-green-400/40 transition-all duration-300 hover:glow-green">
          <div className="text-4xl mb-4">♻️</div>
          <h3 className="text-xl font-semibold text-green-400 mb-2">Smart Sorting</h3>
          <p className="text-gray-400">AI-powered waste classification to help you dispose correctly</p>
        </div>
        
        <div className="bg-card/50 backdrop-blur-sm border border-teal-500/20 rounded-2xl p-6 text-center hover:border-teal-400/40 transition-all duration-300 hover:glow-teal">
          <div className="text-4xl mb-4">📊</div>
          <h3 className="text-xl font-semibold text-teal-400 mb-2">Track Impact</h3>
          <p className="text-gray-400">Monitor your environmental impact and earn sustainability points</p>
        </div>
        
        <div className="bg-card/50 backdrop-blur-sm border border-green-500/20 rounded-2xl p-6 text-center hover:border-green-400/40 transition-all duration-300 hover:glow-green">
          <div className="text-4xl mb-4">🏆</div>
          <h3 className="text-xl font-semibold text-green-400 mb-2">Earn Rewards</h3>
          <p className="text-gray-400">Unlock badges and compete with friends for sustainability goals</p>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 animate-bounce">
        <div className="w-6 h-10 border-2 border-green-400/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-green-400 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </div>
  );
}