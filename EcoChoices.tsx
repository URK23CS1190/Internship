import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Plus, CheckCircle, Target, Zap } from 'lucide-react';

export function EcoChoices() {
  const [addedChoices, setAddedChoices] = useState<number[]>([]);

  const ecoChoices = [
    {
      id: 1,
      title: 'Use a reusable water bottle',
      icon: '🧴',
      category: 'Plastic Reduction',
      points: 10,
      impact: 'Saves 1 plastic bottle',
      description: 'Ditch single-use plastic bottles and stay hydrated sustainably.',
      difficulty: 'Easy'
    },
    {
      id: 2,
      title: 'Skip plastic cutlery today',
      icon: '🍴',
      category: 'Plastic Reduction',
      points: 8,
      impact: 'Prevents plastic waste',
      description: 'Bring your own utensils or choose dine-in options.',
      difficulty: 'Easy'
    },
    {
      id: 3,
      title: 'Try a plant-based meal',
      icon: '🌱',
      category: 'Carbon Footprint',
      points: 15,
      impact: 'Reduces CO₂ by 2.5kg',
      description: 'Explore delicious vegetarian or vegan options on campus.',
      difficulty: 'Medium'
    },
    {
      id: 4,
      title: 'Walk or bike to class',
      icon: '🚲',
      category: 'Transportation',
      points: 12,
      impact: 'Saves fuel & emissions',
      description: 'Leave the car behind and enjoy active transportation.',
      difficulty: 'Easy'
    },
    {
      id: 5,
      title: 'Use digital receipts',
      icon: '📱',
      category: 'Paper Reduction',
      points: 5,
      impact: 'Saves paper',
      description: 'Opt for email receipts instead of printed ones.',
      difficulty: 'Easy'
    },
    {
      id: 6,
      title: 'Bring your own shopping bag',
      icon: '👜',
      category: 'Plastic Reduction',
      points: 7,
      impact: 'Prevents bag waste',
      description: 'Keep a reusable bag handy for campus store visits.',
      difficulty: 'Easy'
    },
    {
      id: 7,
      title: 'Take shorter showers',
      icon: '🚿',
      category: 'Water Conservation',
      points: 10,
      impact: 'Saves 25L of water',
      description: 'Aim for 5-minute showers to conserve water and energy.',
      difficulty: 'Medium'
    },
    {
      id: 8,
      title: 'Use both sides of paper',
      icon: '📄',
      category: 'Paper Reduction',
      points: 6,
      impact: 'Saves trees',
      description: 'Print double-sided or reuse single-sided sheets for notes.',
      difficulty: 'Easy'
    }
  ];

  const handleAddChoice = (choiceId: number) => {
    if (!addedChoices.includes(choiceId)) {
      setAddedChoices([...addedChoices, choiceId]);
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Plastic Reduction': return 'bg-red-500/20 text-red-400 border-red-400/40';
      case 'Carbon Footprint': return 'bg-green-500/20 text-green-400 border-green-400/40';
      case 'Transportation': return 'bg-blue-500/20 text-blue-400 border-blue-400/40';
      case 'Paper Reduction': return 'bg-yellow-500/20 text-yellow-400 border-yellow-400/40';
      case 'Water Conservation': return 'bg-cyan-500/20 text-cyan-400 border-cyan-400/40';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-400/40';
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'text-green-400';
      case 'Medium': return 'text-yellow-400';
      case 'Hard': return 'text-red-400';
      default: return 'text-gray-400';
    }
  };

  const totalPoints = addedChoices.reduce((sum, choiceId) => {
    const choice = ecoChoices.find(c => c.id === choiceId);
    return sum + (choice?.points || 0);
  }, 0);

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-green-400 to-teal-400 bg-clip-text text-transparent">
            Daily Eco Choices 🌱
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
            Small actions, big impact! Choose sustainable habits to add to your daily routine 
            and watch your environmental impact grow.
          </p>
          
          {/* Stats Bar */}
          <div className="flex flex-wrap justify-center gap-6 mb-8">
            <div className="bg-card/50 backdrop-blur-sm border border-green-500/20 rounded-xl px-6 py-3">
              <div className="flex items-center gap-2">
                <Target className="w-5 h-5 text-green-400" />
                <span className="text-green-400 font-semibold">{addedChoices.length}</span>
                <span className="text-gray-300">Goals Added</span>
              </div>
            </div>
            <div className="bg-card/50 backdrop-blur-sm border border-teal-500/20 rounded-xl px-6 py-3">
              <div className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-teal-400" />
                <span className="text-teal-400 font-semibold">{totalPoints}</span>
                <span className="text-gray-300">Points Today</span>
              </div>
            </div>
          </div>
        </div>

        {/* Eco Choices Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {ecoChoices.map((choice) => {
            const isAdded = addedChoices.includes(choice.id);
            
            return (
              <Card 
                key={choice.id}
                className={`bg-card/50 backdrop-blur-sm border rounded-2xl overflow-hidden transform hover:scale-105 transition-all duration-300 ${
                  isAdded 
                    ? 'border-green-400/60 glow-green' 
                    : 'border-gray-600/30 hover:border-green-400/40'
                }`}
              >
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between mb-2">
                    <div className="text-3xl">{choice.icon}</div>
                    <Badge 
                      variant="outline" 
                      className={`text-xs ${getCategoryColor(choice.category)}`}
                    >
                      {choice.category}
                    </Badge>
                  </div>
                  <CardTitle className="text-lg leading-tight text-gray-200">
                    {choice.title}
                  </CardTitle>
                  <CardDescription className="text-sm text-gray-400">
                    {choice.description}
                  </CardDescription>
                </CardHeader>
                
                <CardContent className="pt-0">
                  <div className="space-y-3">
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-gray-400">Impact:</span>
                      <span className="text-teal-400 font-medium">{choice.impact}</span>
                    </div>
                    
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-gray-400">Difficulty:</span>
                      <span className={`font-medium ${getDifficultyColor(choice.difficulty)}`}>
                        {choice.difficulty}
                      </span>
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-1">
                        <Zap className="w-4 h-4 text-yellow-400" />
                        <span className="text-yellow-400 font-semibold">{choice.points}</span>
                        <span className="text-gray-400 text-sm">pts</span>
                      </div>
                      
                      <Button
                        onClick={() => handleAddChoice(choice.id)}
                        disabled={isAdded}
                        size="sm"
                        className={isAdded 
                          ? "bg-green-500/20 text-green-400 hover:bg-green-500/30 cursor-default"
                          : "bg-gradient-to-r from-green-500 to-teal-500 hover:from-green-600 hover:to-teal-600 text-black font-medium"
                        }
                      >
                        {isAdded ? (
                          <>
                            <CheckCircle className="w-4 h-4 mr-1" />
                            Added
                          </>
                        ) : (
                          <>
                            <Plus className="w-4 h-4 mr-1" />
                            Add Goal
                          </>
                        )}
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* My Goals Section */}
        {addedChoices.length > 0 && (
          <div className="mt-16">
            <h3 className="text-2xl font-bold text-center mb-8 text-green-400">My Today's Goals 🎯</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {addedChoices.map((choiceId) => {
                const choice = ecoChoices.find(c => c.id === choiceId);
                if (!choice) return null;
                
                return (
                  <div 
                    key={choiceId}
                    className="bg-green-500/10 backdrop-blur-sm border border-green-400/30 rounded-xl p-4 glow-green"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{choice.icon}</span>
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-200">{choice.title}</h4>
                        <p className="text-sm text-green-400">+{choice.points} points</p>
                      </div>
                      <CheckCircle className="w-5 h-5 text-green-400" />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}