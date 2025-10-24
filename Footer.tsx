import React from 'react';
import { Separator } from './ui/separator';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-16 border-t border-green-500/20 bg-black/20 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 rounded-full bg-gradient-to-r from-green-400 to-teal-400 glow-green flex items-center justify-center">
                <span className="text-black">🌱</span>
              </div>
              <h1 className="text-xl font-bold text-green-400 text-glow-green">EcoSight</h1>
            </div>
            <p className="text-gray-400 max-w-md">
              Empowering students to make sustainable choices and create a greener campus community. 
              Every action counts towards a better planet.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-gray-200 mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="#home" className="text-gray-400 hover:text-green-400 transition-colors">Home</a></li>
              <li><a href="#rules" className="text-gray-400 hover:text-green-400 transition-colors">Bin Guide</a></li>
              <li><a href="#scanner" className="text-gray-400 hover:text-green-400 transition-colors">AI Scanner</a></li>
              <li><a href="#dashboard" className="text-gray-400 hover:text-green-400 transition-colors">Dashboard</a></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-semibold text-gray-200 mb-4">Support</h3>
            <ul className="space-y-2">
              <li><a href="#about" className="text-gray-400 hover:text-teal-400 transition-colors">About</a></li>
              <li><a href="#privacy" className="text-gray-400 hover:text-teal-400 transition-colors">Privacy</a></li>
              <li><a href="#feedback" className="text-gray-400 hover:text-teal-400 transition-colors">Feedback</a></li>
              <li><a href="#contact" className="text-gray-400 hover:text-teal-400 transition-colors">Contact</a></li>
            </ul>
          </div>
        </div>

        <Separator className="bg-green-500/20 my-6" />

        {/* Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm mb-4 md:mb-0">
            © {currentYear} EcoSight • Your University Name Hackathon 2025
          </p>
          
          <div className="flex items-center space-x-4 text-sm text-gray-400">
            <span>Made with 💚 for sustainability</span>
            <div className="flex space-x-1">
              <span className="animate-twinkle">🌱</span>
              <span className="animate-twinkle" style={{ animationDelay: '0.5s' }}>♻️</span>
              <span className="animate-twinkle" style={{ animationDelay: '1s' }}>🌍</span>
            </div>
          </div>
        </div>

        {/* Floating Elements */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute bottom-4 left-10 text-green-400/20 text-2xl animate-float">🍃</div>
          <div className="absolute bottom-8 right-20 text-teal-400/20 text-xl animate-float" style={{ animationDelay: '1s' }}>⭐</div>
          <div className="absolute bottom-6 left-1/3 text-green-400/20 text-lg animate-float" style={{ animationDelay: '2s' }}>🌱</div>
        </div>
      </div>
    </footer>
  );
}