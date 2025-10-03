import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Volume2 } from "lucide-react";

export default function CounterButton({ count, onIncrement, onComplete }) {
  const [isPressed, setIsPressed] = useState(false);
  
  useEffect(() => {
    if (count === 108) {
      // Play completion sound
      const audio = new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBzWh0N6nbx4FMIWB+cOHPhAbZrLvwZUQCEqN3+aEQgMiU6Xt3Hc7CSqJ');
      audio.play().catch(() => {});
      onComplete();
    }
  }, [count, onComplete]);
  
  const handlePress = () => {
    if (count >= 108) return;
    
    setIsPressed(true);
    
    // Haptic feedback (vibration)
    if (navigator.vibrate) {
      navigator.vibrate(50);
    }
    
    onIncrement();
    
    setTimeout(() => setIsPressed(false), 150);
  };
  
  const progress = Math.min((count / 108) * 100, 100);
  
  return (
    <div className="flex flex-col items-center space-y-6">
      {/* Progress ring */}
      <div className="relative">
        <svg className="w-64 h-64 transform -rotate-90" viewBox="0 0 200 200">
          <circle
            cx="100"
            cy="100"
            r="80"
            stroke="#fed7c3"
            strokeWidth="8"
            fill="transparent"
          />
          <motion.circle
            cx="100"
            cy="100"
            r="80"
            stroke="url(#gradient)"
            strokeWidth="8"
            fill="transparent"
            strokeLinecap="round"
            strokeDasharray={`${2 * Math.PI * 80}`}
            initial={{ strokeDashoffset: 2 * Math.PI * 80 }}
            animate={{ strokeDashoffset: 2 * Math.PI * 80 - (progress / 100) * 2 * Math.PI * 80 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          />
          <defs>
            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ff6b35" />
              <stop offset="50%" stopColor="#f7931e" />
              <stop offset="100%" stopColor="#ff4500" />
            </linearGradient>
          </defs>
        </svg>
        
        {/* Counter button */}
        <motion.button
          className={`absolute inset-8 rounded-full bg-gradient-to-br from-orange-400 via-red-500 to-orange-600 
                     flex items-center justify-center shadow-2xl text-white font-bold text-6xl
                     ${count >= 108 ? 'cursor-not-allowed opacity-75' : 'cursor-pointer hover:shadow-3xl'}
                     transition-all duration-200`}
          onClick={handlePress}
          disabled={count >= 108}
          whileHover={count < 108 ? { scale: 1.05 } : {}}
          whileTap={count < 108 ? { scale: 0.95 } : {}}
          animate={isPressed ? { scale: 0.9 } : { scale: 1 }}
          style={{
            background: count >= 108 
              ? 'linear-gradient(to bottom right, #22c55e, #16a34a)' 
              : undefined
          }}
        >
          <motion.span
            animate={count >= 108 ? { scale: [1, 1.2, 1] } : {}}
            transition={{ duration: 1, repeat: count >= 108 ? Infinity : 0 }}
            className="devanagari"
          >
            {count >= 108 ? '✓' : count}
          </motion.span>
        </motion.button>
      </div>
      
      {/* Status text */}
      <div className="text-center space-y-2">
        <motion.p 
          className="text-lg text-gray-600"
          animate={{ opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          {count >= 108 ? 'Completed! 🎉' : `${108 - count} remaining`}
        </motion.p>
        
        {count >= 108 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-center gap-2 text-green-600"
          >
            <Volume2 className="w-4 h-4" />
            <span className="text-sm">108 जाप पूर्ण</span>
          </motion.div>
        )}
      </div>
    </div>
  );
}