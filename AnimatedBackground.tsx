import React, { useEffect, useState } from 'react';

interface FloatingElement {
  id: number;
  type: 'paper' | 'leaf' | 'star' | 'bottle';
  x: number;
  y: number;
  size: number;
  speed: number;
  rotation: number;
}

export function AnimatedBackground() {
  const [elements, setElements] = useState<FloatingElement[]>([]);

  useEffect(() => {
    const generateElements = () => {
      const newElements: FloatingElement[] = [];
      
      // Generate floating elements
      for (let i = 0; i < 30; i++) {
        newElements.push({
          id: i,
          type: ['paper', 'leaf', 'star', 'bottle'][Math.floor(Math.random() * 4)] as FloatingElement['type'],
          x: Math.random() * 100,
          y: Math.random() * 100,
          size: Math.random() * 20 + 10,
          speed: Math.random() * 10 + 5,
          rotation: Math.random() * 360,
        });
      }
      
      setElements(newElements);
    };

    generateElements();
  }, []);

  const getEmoji = (type: FloatingElement['type']) => {
    switch (type) {
      case 'paper': return '📄';
      case 'leaf': return '🍃';
      case 'star': return '⭐';
      case 'bottle': return '🧴';
      default: return '⭐';
    }
  };

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {elements.map((element) => (
        <div
          key={element.id}
          className={`absolute ${
            element.type === 'star' ? 'animate-twinkle' : 'animate-float'
          } opacity-20`}
          style={{
            left: `${element.x}%`,
            top: `${element.y}%`,
            fontSize: `${element.size}px`,
            animationDelay: `${element.id * 0.1}s`,
            animationDuration: `${element.speed}s`,
            transform: `rotate(${element.rotation}deg)`,
          }}
        >
          {getEmoji(element.type)}
        </div>
      ))}
      
      {/* Galaxy gradient overlay */}
      <div className="absolute inset-0 bg-gradient-radial from-transparent via-purple-900/10 to-transparent" />
      
      {/* Subtle grid pattern */}
      <div 
        className="absolute inset-0 opacity-5" 
        style={{
          backgroundImage: `
            linear-gradient(rgba(0, 255, 136, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 255, 136, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px'
        }}
      />
    </div>
  );
}