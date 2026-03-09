import { useState } from 'react';
import { motion } from 'framer-motion';

const LogoShowcase = () => {
  const [selectedLogo, setSelectedLogo] = useState(0);

  const logoVariations = [
    // Logo 1: Modern Gradient
    {
      id: 1,
      name: "Modern Gradient",
      component: (
        <div className="flex items-center space-x-2">
          <div className="relative">
            <div className="w-8 h-8 bg-gradient-to-br from-purple-600 to-pink-600 rounded-lg transform rotate-12"></div>
            <div className="absolute -top-1 -right-1 w-4 h-4 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full"></div>
          </div>
          <span className="font-bold text-xl bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            FashionStore
          </span>
        </div>
      )
    },
    // Logo 2: Elegant Typography
    {
      id: 2,
      name: "Elegant Typography",
      component: (
        <div className="flex items-center space-x-1">
          <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center">
            <span className="text-white font-bold text-sm">F</span>
          </div>
          <span className="font-serif text-xl text-gray-800 tracking-wide">
            Fashion<span className="font-light">Store</span>
          </span>
        </div>
      )
    },
    // Logo 3: Geometric Design
    {
      id: 3,
      name: "Geometric Design",
      component: (
        <div className="flex items-center space-x-2">
          <div className="relative w-8 h-8">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-teal-500 rounded-lg transform rotate-45"></div>
            <div className="absolute inset-1 bg-white rounded-lg transform rotate-45"></div>
            <div className="absolute inset-2 bg-gradient-to-r from-blue-500 to-teal-500 rounded-lg transform rotate-45"></div>
          </div>
          <span className="font-bold text-xl text-gray-800">
            Fashion<span className="text-blue-500">Store</span>
          </span>
        </div>
      )
    },
    // Logo 4: Minimalist Chic
    {
      id: 4,
      name: "Minimalist Chic",
      component: (
        <div className="flex items-center space-x-2">
          <div className="flex space-x-1">
            <div className="w-2 h-8 bg-rose-500 rounded-full"></div>
            <div className="w-2 h-6 bg-rose-400 rounded-full mt-1"></div>
            <div className="w-2 h-4 bg-rose-300 rounded-full mt-2"></div>
          </div>
          <span className="font-light text-xl text-gray-700 tracking-wider">
            FASHION<span className="font-bold">STORE</span>
          </span>
        </div>
      )
    },
    // Logo 5: Luxury Brand Style
    {
      id: 5,
      name: "Luxury Brand Style",
      component: (
        <div className="flex items-center space-x-2">
          <div className="relative w-8 h-8 border-2 border-yellow-500 rounded-full flex items-center justify-center bg-gradient-to-br from-yellow-400 to-yellow-600">
            <span className="text-white font-bold text-xs">FS</span>
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-gradient-to-br from-yellow-300 to-yellow-500 rounded-full"></div>
          </div>
          <span className="font-bold text-xl text-gray-800 tracking-wide">
            Fashion<span className="text-yellow-600">Store</span>
          </span>
        </div>
      )
    }
  ];

  return (
    <div className="max-w-4xl mx-auto p-8">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">FashionStore Logo Variations</h1>
        <p className="text-gray-600">Professional animated logos that cycle automatically</p>
      </div>

      {/* Logo Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {logoVariations.map((logo, index) => (
          <motion.div
            key={logo.id}
            className={`p-6 rounded-xl border-2 cursor-pointer transition-all ${
              selectedLogo === index
                ? 'border-purple-500 bg-purple-50'
                : 'border-gray-200 bg-white hover:border-gray-300'
            }`}
            onClick={() => setSelectedLogo(index)}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="flex flex-col items-center space-y-3">
              <div className="h-16 flex items-center justify-center">
                {logo.component}
              </div>
              <h3 className="font-medium text-gray-700">{logo.name}</h3>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Selected Logo Display */}
      <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-8 text-center">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">
          Currently Selected: {logoVariations[selectedLogo].name}
        </h2>
        <div className="flex justify-center items-center h-20 mb-4">
          <motion.div
            key={selectedLogo}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
          >
            {logoVariations[selectedLogo].component}
          </motion.div>
        </div>
        <p className="text-gray-600 text-sm">
          This logo will automatically cycle through all variations every 3 seconds in the live application
        </p>
      </div>

      {/* Features */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="text-center p-4">
          <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-2">
            <span className="text-purple-600 font-bold">5</span>
          </div>
          <h3 className="font-semibold text-gray-800">Logo Variations</h3>
          <p className="text-sm text-gray-600">Multiple professional designs</p>
        </div>
        <div className="text-center p-4">
          <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
            <span className="text-blue-600 font-bold">3s</span>
          </div>
          <h3 className="font-semibold text-gray-800">Auto Cycle</h3>
          <p className="text-sm text-gray-600">Changes every 3 seconds</p>
        </div>
        <div className="text-center p-4">
          <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
            <span className="text-green-600 font-bold">✨</span>
          </div>
          <h3 className="font-semibold text-gray-800">Smooth Animations</h3>
          <p className="text-sm text-gray-600">Elegant transitions</p>
        </div>
      </div>
    </div>
  );
};

export default LogoShowcase;
