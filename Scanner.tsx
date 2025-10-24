import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Camera, Upload, Sparkles } from 'lucide-react';

export function Scanner() {
  const [scannedItem, setScannedItem] = useState<string>('');
  const [result, setResult] = useState<{
    item: string;
    bin: string;
    color: string;
    confidence: number;
    tips: string[];
  } | null>(null);
  const [isScanning, setIsScanning] = useState(false);

  const mockScanResults = [
    {
      item: 'Plastic Water Bottle',
      bin: 'Blue Bin',
      color: 'blue',
      confidence: 94,
      tips: ['Remove cap before recycling', 'Rinse if contains residue', 'Crush to save space']
    },
    {
      item: 'Apple Core',
      bin: 'Green Bin',
      color: 'green',
      confidence: 98,
      tips: ['Perfect for composting', 'Will decompose in 2-4 weeks', 'Great for soil nutrients']
    },
    {
      item: 'Pizza Box',
      bin: 'Red Bin',
      color: 'red',
      confidence: 87,
      tips: ['Grease contamination prevents recycling', 'Tear off clean parts for blue bin', 'Consider reusable containers next time']
    },
    {
      item: 'Aluminum Can',
      bin: 'Blue Bin',
      color: 'blue',
      confidence: 96,
      tips: ['Highly recyclable material', 'Can be recycled infinitely', 'Rinse before disposal']
    },
    {
      item: 'Banana Peel',
      bin: 'Green Bin',
      color: 'green',
      confidence: 99,
      tips: ['Excellent compost material', 'Rich in potassium', 'Decomposes quickly']
    }
  ];

  const handleScan = () => {
    setIsScanning(true);
    
    setTimeout(() => {
      const randomResult = mockScanResults[Math.floor(Math.random() * mockScanResults.length)];
      setResult(randomResult);
      setIsScanning(false);
    }, 2000);
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setScannedItem(file.name);
      handleScan();
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-green-400 to-teal-400 bg-clip-text text-transparent">
            AI Waste Scanner 🔍
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Our AI will analyze your waste item and tell you exactly which bin to use. 
            Simply scan or upload a photo to get started!
          </p>
        </div>

        {/* Scanner Interface */}
        <Card className="bg-card/50 backdrop-blur-sm border border-green-500/20 rounded-2xl mb-8 hover:glow-green transition-all duration-300">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl text-green-400 flex items-center justify-center gap-2">
              <Camera className="w-6 h-6" />
              Scan Your Trash
            </CardTitle>
            <CardDescription className="text-gray-300">
              Get instant AI-powered waste classification
            </CardDescription>
          </CardHeader>
          
          <CardContent className="space-y-6">
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                onClick={handleScan}
                disabled={isScanning}
                size="lg"
                className="bg-gradient-to-r from-green-500 to-teal-500 hover:from-green-600 hover:to-teal-600 text-black font-semibold px-8 py-4 rounded-full glow-green transform hover:scale-105 transition-all duration-300"
              >
                {isScanning ? (
                  <>
                    <Sparkles className="w-5 h-5 mr-2 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Camera className="w-5 h-5 mr-2" />
                    Open Camera
                  </>
                )}
              </Button>
              
              <div className="relative">
                <input
                  type="file"
                  id="fileUpload"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />
                <Button
                  onClick={() => document.getElementById('fileUpload')?.click()}
                  variant="outline"
                  size="lg"
                  className="border-teal-400 text-teal-400 hover:bg-teal-500/10 px-8 py-4 rounded-full font-semibold transform hover:scale-105 transition-all duration-300"
                >
                  <Upload className="w-5 h-5 mr-2" />
                  Upload Image
                </Button>
              </div>
            </div>

            {/* Mock Camera Preview */}
            <div className="bg-black/50 rounded-2xl p-8 border border-gray-600/30 text-center">
              <div className="w-full h-48 bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl flex items-center justify-center border-2 border-dashed border-gray-500">
                {isScanning ? (
                  <div className="text-center">
                    <div className="w-16 h-16 border-4 border-green-400 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                    <p className="text-green-400">Analyzing your item...</p>
                  </div>
                ) : (
                  <div className="text-gray-400">
                    <Camera className="w-16 h-16 mx-auto mb-4 opacity-50" />
                    <p>Camera preview will appear here</p>
                  </div>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Scan Result */}
        {result && (
          <Card className={`bg-gradient-to-br ${
            result.color === 'green' ? 'from-green-500/20 to-emerald-500/20 border-green-400/40' :
            result.color === 'blue' ? 'from-blue-500/20 to-cyan-500/20 border-blue-400/40' :
            'from-red-500/20 to-pink-500/20 border-red-400/40'
          } backdrop-blur-sm border rounded-2xl overflow-hidden transform hover:scale-105 transition-all duration-300`}>
            <CardHeader className="text-center">
              <div className="text-6xl mb-4">
                {result.color === 'green' ? '🌱' : result.color === 'blue' ? '♻️' : '🗑️'}
              </div>
              <CardTitle className={`text-2xl font-bold ${
                result.color === 'green' ? 'text-green-400' : 
                result.color === 'blue' ? 'text-blue-400' : 
                'text-red-400'
              }`}>
                Dispose in {result.bin}
              </CardTitle>
              <CardDescription className="text-gray-300 text-lg">
                Item: {result.item} • Confidence: {result.confidence}%
              </CardDescription>
            </CardHeader>
            
            <CardContent>
              <div className="space-y-4">
                <h4 className="font-semibold text-gray-200">💡 Disposal Tips:</h4>
                <ul className="space-y-2">
                  {result.tips.map((tip, idx) => (
                    <li key={idx} className="flex items-start space-x-3 text-gray-300">
                      <div className={`w-2 h-2 rounded-full mt-2 ${
                        result.color === 'green' ? 'bg-green-400' : 
                        result.color === 'blue' ? 'bg-blue-400' : 
                        'bg-red-400'
                      } animate-pulse`} style={{ animationDelay: `${idx * 0.1}s` }} />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Recent Scans */}
        <div className="mt-16">
          <h3 className="text-2xl font-bold text-center mb-8 text-teal-400">Recent Scans</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {mockScanResults.slice(0, 3).map((scan, idx) => (
              <div 
                key={idx}
                className="bg-card/30 backdrop-blur-sm border border-gray-600/30 rounded-xl p-4 hover:border-teal-400/40 transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-300 text-sm">{scan.item}</span>
                  <span className={`text-sm font-semibold ${
                    scan.color === 'green' ? 'text-green-400' : 
                    scan.color === 'blue' ? 'text-blue-400' : 
                    'text-red-400'
                  }`}>
                    {scan.bin}
                  </span>
                </div>
                <div className="text-xs text-gray-400">{scan.confidence}% confidence</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}