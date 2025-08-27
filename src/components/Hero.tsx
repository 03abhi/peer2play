import React from 'react';
import { ChevronDown } from 'lucide-react';
import Button from './ui/Button';

const Hero = () => {
  const scrollToNextSection = () => {
    const gamersSection = document.getElementById('gamers');
    if (gamersSection) {
      gamersSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background with gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-yellow-400 via-yellow-500 to-amber-600 opacity-90 z-0"></div>
      
      {/* Animated background effect */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -inset-[10px] opacity-30">
          {[...Array(20)].map((_, index) => (
            <div 
              key={index}
              className="absolute rounded-full bg-gradient-to-br from-yellow-300 to-amber-400"
              style={{
                width: `${Math.random() * 300 + 50}px`,
                height: `${Math.random() * 300 + 50}px`,
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                opacity: Math.random() * 0.5,
                filter: 'blur(40px)',
                animation: `float ${Math.random() * 10 + 15}s ease-in-out infinite`,
                animationDelay: `${Math.random() * 5}s`
              }}
            />
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold mb-6 text-white">
          <span className="block">Revolutionizing Gaming</span>
          <span className="block bg-clip-text text-transparent bg-gradient-to-r from-amber-200 to-yellow-100">
            With Decentralization
          </span>
        </h1>
        
        <p className="mt-4 max-w-2xl mx-auto text-xl text-amber-50">
          Play, create, and connect in a new ecosystem where gamers truly own their experience.
        </p>
        
        <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
          <Button size="lg" onClick={() => window.open('#', '_blank')}>
            Get Started
          </Button>
          <Button size="lg" variant="outline" onClick={() => window.open('#', '_blank')}>
            Learn More
          </Button>
        </div>

        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <button 
            onClick={scrollToNextSection}
            aria-label="Scroll down"
            className="text-white/80 hover:text-white transition-colors"
          >
            <ChevronDown className="h-8 w-8" />
          </button>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-yellow-50 dark:from-gray-900 to-transparent z-10"></div>
    </section>
  );
};

export default Hero;