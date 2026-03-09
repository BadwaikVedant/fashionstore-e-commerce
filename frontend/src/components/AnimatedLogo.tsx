import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface AnimatedLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

const AnimatedLogo = ({ className = '', size = 'md' }: AnimatedLogoProps) => {
  const [currentLogo, setCurrentLogo] = useState(0);

  const sizeClasses: Record<string, string> = {
    sm: 'w-32 h-10',
    md: 'w-44 h-12',
    lg: 'w-56 h-16',
    xl: 'w-64 h-20'
  };

  const logoVariations = [
    // Logo 1: Modern Gradient
    {
      id: 1,
      component: (
        <div className="flex items-center space-x-2 px-1">
          <div className="relative flex-shrink-0">
            <div className="w-8 h-8 bg-gradient-to-br from-purple-600 to-pink-600 rounded-lg transform rotate-12"></div>
            <div className="absolute -top-1 -right-1 w-4 h-4 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full"></div>
          </div>
          <span className="font-bold text-xl bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent whitespace-nowrap">
            FashionStore
          </span>
        </div>
      )
    },
    // Logo 2: Elegant Typography
    {
      id: 2,
      component: (
        <div className="flex items-center space-x-2 px-1">
          <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center flex-shrink-0">
            <span className="text-white font-bold text-sm">F</span>
          </div>
          <span className="font-serif text-xl text-gray-800 tracking-wide whitespace-nowrap">
            Fashion<span className="font-light">Store</span>
          </span>
        </div>
      )
    },
    // Logo 3: Geometric Design
    {
      id: 3,
      component: (
        <div className="flex items-center space-x-2 px-1">
          <div className="relative w-8 h-8 flex-shrink-0">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-teal-500 rounded-lg transform rotate-45"></div>
            <div className="absolute inset-1 bg-white rounded-lg transform rotate-45"></div>
            <div className="absolute inset-2 bg-gradient-to-r from-blue-500 to-teal-500 rounded-lg transform rotate-45"></div>
          </div>
          <span className="font-bold text-xl text-gray-800 whitespace-nowrap">
            Fashion<span className="text-blue-500">Store</span>
          </span>
        </div>
      )
    },
    // Logo 4: Minimalist Chic
    {
      id: 4,
      component: (
        <div className="flex items-center space-x-2 px-1">
          <div className="flex space-x-1 flex-shrink-0">
            <div className="w-2 h-8 bg-rose-500 rounded-full"></div>
            <div className="w-2 h-6 bg-rose-400 rounded-full mt-1"></div>
            <div className="w-2 h-4 bg-rose-300 rounded-full mt-2"></div>
          </div>
          <span className="font-light text-xl text-gray-700 tracking-wider whitespace-nowrap">
            FASHION<span className="font-bold">STORE</span>
          </span>
        </div>
      )
    },
    // Logo 5: Luxury Brand Style
    {
      id: 5,
      component: (
        <div className="flex items-center space-x-2 px-1">
          <div className="relative w-8 h-8 border-2 border-yellow-500 rounded-full flex items-center justify-center bg-gradient-to-br from-yellow-400 to-yellow-600 flex-shrink-0">
            <span className="text-white font-bold text-xs">FS</span>
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-gradient-to-br from-yellow-300 to-yellow-500 rounded-full"></div>
          </div>
          <span className="font-bold text-xl text-gray-800 tracking-wide whitespace-nowrap">
            Fashion<span className="text-yellow-600">Store</span>
          </span>
        </div>
      )
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentLogo((prev) => (prev + 1) % logoVariations.length);
    }, 3000); // Change every 3 seconds

    return () => clearInterval(interval);
  }, [logoVariations.length]);

  return (
    <div className={`${sizeClasses[size]} ${className} flex items-center justify-center px-2`}>
      <AnimatePresence mode="wait">
        <motion.div
          key={currentLogo}
          initial={{ opacity: 0, y: 20, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.8 }}
          transition={{ 
            duration: 0.6,
            ease: "easeInOut"
          }}
          className="flex items-center justify-center w-full"
        >
          {logoVariations[currentLogo].component}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default AnimatedLogo;
