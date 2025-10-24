import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function Rules() {
  const bins = [
    {
      color: 'green',
      title: 'Green Bin',
      subtitle: 'Compostable Waste',
      icon: '🌱',
      items: [
        'Food scraps and leftovers',
        'Fruit and vegetable peels',
        'Coffee grounds and tea bags',
        'Eggshells and nutshells',
        'Paper napkins (unbleached)',
        'Yard trimmings and leaves'
      ],
      bgGradient: 'from-green-500/20 to-emerald-500/20',
      borderColor: 'border-green-400/40',
      glowClass: 'hover:glow-green'
    },
    {
      color: 'blue',
      title: 'Blue Bin',
      subtitle: 'Recyclables',
      icon: '♻️',
      items: [
        'Plastic bottles and containers',
        'Aluminum cans and foils',
        'Glass bottles and jars',
        'Paper and cardboard',
        'Magazines and newspapers',
        'Metal cans and lids'
      ],
      bgGradient: 'from-blue-500/20 to-cyan-500/20',
      borderColor: 'border-blue-400/40',
      glowClass: 'hover:shadow-blue-500/30'
    },
    {
      color: 'red',
      title: 'Red Bin',
      subtitle: 'Non-recyclables',
      icon: '🗑️',
      items: [
        'Food-contaminated packaging',
        'Plastic bags and wrappers',
        'Styrofoam containers',
        'Broken ceramics and glass',
        'Medical waste and diapers',
        'Mixed material items'
      ],
      bgGradient: 'from-red-500/20 to-pink-500/20',
      borderColor: 'border-red-400/40',
      glowClass: 'hover:shadow-red-500/30'
    }
  ];

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-green-400 to-teal-400 bg-clip-text text-transparent">
            Know Your Bins ♻️
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Proper waste segregation is the first step towards a sustainable campus. 
            Learn which items go where to maximize recycling and composting efforts.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {bins.map((bin, index) => (
            <Card 
              key={bin.color}
              className={`bg-gradient-to-br ${bin.bgGradient} backdrop-blur-sm border ${bin.borderColor} rounded-2xl overflow-hidden transform hover:scale-105 transition-all duration-300 ${bin.glowClass}`}
            >
              <CardHeader className="text-center pb-4">
                <div className="text-6xl mb-4 animate-bounce" style={{ animationDelay: `${index * 0.2}s` }}>
                  {bin.icon}
                </div>
                <CardTitle className={`text-2xl font-bold ${
                  bin.color === 'green' ? 'text-green-400' : 
                  bin.color === 'blue' ? 'text-blue-400' : 
                  'text-red-400'
                }`}>
                  {bin.title}
                </CardTitle>
                <CardDescription className="text-gray-300 text-lg">
                  {bin.subtitle}
                </CardDescription>
              </CardHeader>
              
              <CardContent>
                <ul className="space-y-3">
                  {bin.items.map((item, idx) => (
                    <li key={idx} className="flex items-center space-x-3 text-gray-300">
                      <div className={`w-2 h-2 rounded-full ${
                        bin.color === 'green' ? 'bg-green-400' : 
                        bin.color === 'blue' ? 'bg-blue-400' : 
                        'bg-red-400'
                      } animate-pulse`} style={{ animationDelay: `${idx * 0.1}s` }} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Pro Tips Section */}
        <div className="bg-card/30 backdrop-blur-sm border border-teal-500/20 rounded-2xl p-8 hover:glow-teal transition-all duration-300">
          <h3 className="text-2xl font-bold text-teal-400 mb-6 text-center">💡 Pro Tips for Better Sorting</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <span className="text-green-400 text-xl">✓</span>
                <p className="text-gray-300">Rinse containers before recycling to avoid contamination</p>
              </div>
              <div className="flex items-start space-x-3">
                <span className="text-green-400 text-xl">✓</span>
                <p className="text-gray-300">Remove caps and lids from bottles before disposal</p>
              </div>
              <div className="flex items-start space-x-3">
                <span className="text-green-400 text-xl">✓</span>
                <p className="text-gray-300">Check local recycling guidelines for specific materials</p>
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <span className="text-green-400 text-xl">✓</span>
                <p className="text-gray-300">Compost only organic, biodegradable materials</p>
              </div>
              <div className="flex items-start space-x-3">
                <span className="text-green-400 text-xl">✓</span>
                <p className="text-gray-300">Break down cardboard boxes to save space</p>
              </div>
              <div className="flex items-start space-x-3">
                <span className="text-green-400 text-xl">✓</span>
                <p className="text-gray-300">When in doubt, use the EcoSight scanner!</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}