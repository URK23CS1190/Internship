import React from 'react';
import { Button } from './ui/button';

interface NavbarProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
}

export function Navbar({ activeSection, onSectionChange }: NavbarProps) {
  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'rules', label: 'Rules' },
    { id: 'scanner', label: 'Scanner' },
    { id: 'choices', label: 'Choices' },
    { id: 'dashboard', label: 'Dashboard' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/20 backdrop-blur-md border-b border-green-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-green-400 to-teal-400 glow-green flex items-center justify-center">
              <span className="text-black">🌱</span>
            </div>
            <h1 className="text-xl font-bold text-green-400 text-glow-green">EcoSight</h1>
          </div>
          
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => (
              <Button
                key={item.id}
                variant={activeSection === item.id ? "default" : "ghost"}
                size="sm"
                onClick={() => onSectionChange(item.id)}
                className={
                  activeSection === item.id
                    ? "bg-green-500/20 text-green-400 hover:bg-green-500/30 glow-green"
                    : "text-gray-300 hover:text-green-400 hover:bg-green-500/10"
                }
              >
                {item.label}
              </Button>
            ))}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="sm"
              className="text-gray-300 hover:text-green-400"
            >
              <span className="sr-only">Open menu</span>
              ☰
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}