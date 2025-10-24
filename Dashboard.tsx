import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { Flame, Droplets, Recycle, TreePine, Award, TrendingUp } from 'lucide-react';

export function Dashboard() {
  const weeklyData = [
    { day: 'Mon', points: 45, co2: 3.2, plastic: 2 },
    { day: 'Tue', points: 38, co2: 2.8, plastic: 1 },
    { day: 'Wed', points: 52, co2: 4.1, plastic: 3 },
    { day: 'Thu', points: 41, co2: 3.5, plastic: 2 },
    { day: 'Fri', points: 48, co2: 3.8, plastic: 2 },
    { day: 'Sat', points: 35, co2: 2.5, plastic: 1 },
    { day: 'Sun', points: 42, co2: 3.0, plastic: 2 }
  ];

  const monthlyData = [
    { month: 'Jan', co2: 78, water: 420, plastic: 23 },
    { month: 'Feb', co2: 85, water: 380, plastic: 19 },
    { month: 'Mar', co2: 92, water: 450, plastic: 16 },
    { month: 'Apr', co2: 88, water: 410, plastic: 14 }
  ];

  const badges = [
    { name: 'Eco Starter', icon: '🌱', description: 'Completed first eco action', earned: true },
    { name: 'Waste Warrior', icon: '♻️', description: 'Sorted 50 items correctly', earned: true },
    { name: 'Water Saver', icon: '💧', description: 'Saved 100L of water', earned: true },
    { name: 'Carbon Crusher', icon: '🌍', description: 'Reduced 25kg CO₂', earned: false },
    { name: 'Plant Pioneer', icon: '🌿', description: '10 plant-based meals', earned: true },
    { name: 'Sustainability Star', icon: '⭐', description: '30-day streak', earned: false }
  ];

  const stats = [
    { label: 'Weekly Streak', value: '5 days', icon: Flame, color: 'text-orange-400', bgColor: 'from-orange-500/20 to-red-500/20' },
    { label: 'CO₂ Saved', value: '22.9 kg', icon: TreePine, color: 'text-green-400', bgColor: 'from-green-500/20 to-emerald-500/20' },
    { label: 'Water Saved', value: '156 L', icon: Droplets, color: 'text-blue-400', bgColor: 'from-blue-500/20 to-cyan-500/20' },
    { label: 'Plastic Avoided', value: '13 items', icon: Recycle, color: 'text-purple-400', bgColor: 'from-purple-500/20 to-pink-500/20' }
  ];

  const currentStreak = 5;
  const streakGoal = 30;

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-green-400 to-teal-400 bg-clip-text text-transparent">
            Impact Dashboard 📊
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Track your environmental impact and celebrate your sustainability achievements. 
            Every small action creates a ripple effect for our planet!
          </p>
        </div>

        {/* Key Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, index) => (
            <Card 
              key={stat.label}
              className={`bg-gradient-to-br ${stat.bgColor} backdrop-blur-sm border border-gray-600/30 rounded-2xl overflow-hidden transform hover:scale-105 transition-all duration-300 hover:glow-green`}
            >
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-400 mb-1">{stat.label}</p>
                    <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
                  </div>
                  <stat.icon className={`w-8 h-8 ${stat.color}`} />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Weekly Points Chart */}
          <Card className="bg-card/50 backdrop-blur-sm border border-green-500/20 rounded-2xl">
            <CardHeader>
              <CardTitle className="text-xl text-green-400 flex items-center gap-2">
                <TrendingUp className="w-5 h-5" />
                Weekly Eco Points
              </CardTitle>
              <CardDescription className="text-gray-400">
                Your sustainability score over the past week
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={200}>
                <LineChart data={weeklyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                  <XAxis dataKey="day" stroke="#9CA3AF" />
                  <YAxis stroke="#9CA3AF" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'rgba(20, 25, 45, 0.9)', 
                      border: '1px solid rgba(0, 255, 136, 0.3)',
                      borderRadius: '8px'
                    }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="points" 
                    stroke="#00ff88" 
                    strokeWidth={3}
                    dot={{ fill: '#00ff88', strokeWidth: 2, r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* CO2 Savings Chart */}
          <Card className="bg-card/50 backdrop-blur-sm border border-teal-500/20 rounded-2xl">
            <CardHeader>
              <CardTitle className="text-xl text-teal-400 flex items-center gap-2">
                <TreePine className="w-5 h-5" />
                Monthly CO₂ Reduction
              </CardTitle>
              <CardDescription className="text-gray-400">
                Kilograms of CO₂ emissions prevented
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                  <XAxis dataKey="month" stroke="#9CA3AF" />
                  <YAxis stroke="#9CA3AF" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'rgba(20, 25, 45, 0.9)', 
                      border: '1px solid rgba(0, 212, 170, 0.3)',
                      borderRadius: '8px'
                    }}
                  />
                  <Bar 
                    dataKey="co2" 
                    fill="url(#tealGradient)"
                    radius={[4, 4, 0, 0]}
                  />
                  <defs>
                    <linearGradient id="tealGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#00d4aa" />
                      <stop offset="100%" stopColor="#00ff88" />
                    </linearGradient>
                  </defs>
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Streak Section */}
        <Card className="bg-gradient-to-r from-orange-500/10 to-red-500/10 backdrop-blur-sm border border-orange-500/20 rounded-2xl mb-12 hover:glow-green transition-all duration-300">
          <CardHeader>
            <CardTitle className="text-2xl text-orange-400 flex items-center gap-2">
              <Flame className="w-6 h-6" />
              Sustainability Streak
            </CardTitle>
            <CardDescription className="text-gray-300">
              Keep up the great work! You're on fire! 🔥
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-gray-300">Current Streak</span>
                <span className="text-2xl font-bold text-orange-400">{currentStreak} days</span>
              </div>
              <Progress value={(currentStreak / streakGoal) * 100} className="h-3" />
              <div className="flex justify-between text-sm text-gray-400">
                <span>0 days</span>
                <span>Goal: {streakGoal} days</span>
              </div>
              <p className="text-center text-green-400 font-medium">
                🎉 {streakGoal - currentStreak} more days to earn the "Sustainability Star" badge!
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Badges Section */}
        <div>
          <h3 className="text-2xl font-bold text-center mb-8 text-teal-400 flex items-center justify-center gap-2">
            <Award className="w-6 h-6" />
            Achievement Badges
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {badges.map((badge, index) => (
              <Card 
                key={index}
                className={`backdrop-blur-sm border rounded-2xl overflow-hidden transform hover:scale-105 transition-all duration-300 ${
                  badge.earned 
                    ? 'bg-gradient-to-br from-green-500/20 to-teal-500/20 border-green-400/40 glow-green' 
                    : 'bg-card/30 border-gray-600/30 opacity-50'
                }`}
              >
                <CardContent className="p-6 text-center">
                  <div className="text-4xl mb-3">{badge.icon}</div>
                  <h4 className={`font-bold mb-2 ${badge.earned ? 'text-green-400' : 'text-gray-400'}`}>
                    {badge.name}
                  </h4>
                  <p className="text-sm text-gray-400 mb-3">{badge.description}</p>
                  <Badge 
                    variant={badge.earned ? "default" : "secondary"}
                    className={badge.earned 
                      ? "bg-green-500/20 text-green-400 border-green-400/40" 
                      : "bg-gray-500/20 text-gray-400 border-gray-400/40"
                    }
                  >
                    {badge.earned ? 'Earned' : 'Locked'}
                  </Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}