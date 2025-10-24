import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent } from './ui/card';
import { MessageCircle, Send, X, Sparkles } from 'lucide-react';

interface Message {
  id: number;
  text: string;
  isUser: boolean;
  timestamp: Date;
}

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Hi! I'm EcoSight's AI assistant. Ask me anything about sustainability, waste sorting, or eco-friendly living! 🌱",
      isUser: false,
      timestamp: new Date()
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const mockResponses = [
    "Great question! For plastic bottles, always rinse them first and remove the cap. The cap can go in recycling too, but separately. 🧴♻️",
    "Composting is amazing! You can compost fruit peels, vegetable scraps, coffee grounds, and even paper napkins. Just avoid meat, dairy, and oils. 🌱",
    "To reduce your carbon footprint on campus, try walking or biking, choose plant-based meals when possible, and use reusable containers. Every small action counts! 🌍",
    "Food waste is a huge issue! Try meal planning, storing food properly, and using the 'first in, first out' rule. Leftover scraps can be composted. 🍽️",
    "Absolutely! You can wash and reuse glass jars for storage, plastic containers for organizing, and even turn old t-shirts into cleaning rags. Get creative! ♻️",
    "Water conservation tips: Take shorter showers, fix leaky faucets, use a reusable water bottle, and only run full loads in washing machines. 💧",
    "E-waste should never go in regular bins! Look for campus e-waste collection points or take old electronics to certified recycling centers. 📱⚡",
    "For sustainable shopping: bring reusable bags, buy in bulk when possible, choose products with minimal packaging, and support local vendors. 🛍️"
  ];

  const handleSendMessage = () => {
    if (!inputText.trim()) return;

    const userMessage: Message = {
      id: messages.length + 1,
      text: inputText,
      isUser: true,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const aiResponse: Message = {
        id: messages.length + 2,
        text: mockResponses[Math.floor(Math.random() * mockResponses.length)],
        isUser: false,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, aiResponse]);
      setIsTyping(false);
    }, 1500);
  };

  const quickQuestions = [
    "How do I sort plastic containers?",
    "What can I compost?",
    "Tips for reducing carbon footprint?",
    "How to reduce food waste?"
  ];

  return (
    <>
      {/* Floating Chat Button */}
      <Button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 w-16 h-16 rounded-full bg-gradient-to-r from-green-500 to-teal-500 hover:from-green-600 hover:to-teal-600 text-black glow-green transform hover:scale-110 transition-all duration-300 z-50 ${
          isOpen ? 'scale-0' : 'scale-100'
        }`}
      >
        <MessageCircle className="w-6 h-6" />
      </Button>

      {/* Chat Window */}
      <div className={`fixed bottom-6 right-6 w-96 max-w-[calc(100vw-2rem)] h-[32rem] transform transition-all duration-300 z-50 ${
        isOpen ? 'scale-100 opacity-100' : 'scale-0 opacity-0'
      }`}>
        <Card className="bg-card/95 backdrop-blur-md border border-green-500/20 rounded-2xl h-full flex flex-col overflow-hidden glow-green">
          {/* Header */}
          <div className="bg-gradient-to-r from-green-500/20 to-teal-500/20 p-4 border-b border-green-500/20">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-green-400 to-teal-400 flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-black" />
                </div>
                <div>
                  <h3 className="font-semibold text-green-400">EcoSight AI</h3>
                  <p className="text-xs text-gray-400">Sustainability Assistant</p>
                </div>
              </div>
              <Button
                onClick={() => setIsOpen(false)}
                variant="ghost"
                size="sm"
                className="text-gray-400 hover:text-gray-200 p-1"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.isUser ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] p-3 rounded-2xl ${
                    message.isUser
                      ? 'bg-gradient-to-r from-green-500 to-teal-500 text-black'
                      : 'bg-muted/50 text-gray-200 border border-gray-600/30'
                  }`}
                >
                  <p className="text-sm">{message.text}</p>
                  <p className={`text-xs mt-1 ${
                    message.isUser ? 'text-black/70' : 'text-gray-400'
                  }`}>
                    {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-muted/50 text-gray-200 border border-gray-600/30 p-3 rounded-2xl">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Quick Questions */}
          {messages.length === 1 && (
            <div className="px-4 pb-2">
              <p className="text-xs text-gray-400 mb-2">Quick questions:</p>
              <div className="space-y-1">
                {quickQuestions.map((question, index) => (
                  <Button
                    key={index}
                    onClick={() => setInputText(question)}
                    variant="ghost"
                    size="sm"
                    className="w-full text-left justify-start text-xs text-gray-300 hover:text-green-400 hover:bg-green-500/10 p-2 h-auto"
                  >
                    {question}
                  </Button>
                ))}
              </div>
            </div>
          )}

          {/* Input */}
          <div className="p-4 border-t border-green-500/20">
            <div className="flex gap-2">
              <Input
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Ask about sustainability..."
                className="flex-1 bg-muted/30 border-gray-600/30 text-gray-200 placeholder-gray-400 focus:border-green-400/40"
              />
              <Button
                onClick={handleSendMessage}
                disabled={!inputText.trim() || isTyping}
                size="sm"
                className="bg-gradient-to-r from-green-500 to-teal-500 hover:from-green-600 hover:to-teal-600 text-black px-3"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </>
  );
}