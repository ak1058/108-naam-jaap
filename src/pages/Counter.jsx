import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { format } from "date-fns";
import { ArrowLeft, RotateCcw } from "lucide-react";
import CounterButton from "../components/CounterButton";

export default function Counter() {
  const [userData, setUserData] = useState(null);
  const [todayCount, setTodayCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem('spiritualCounter');
    if (stored) {
      const data = JSON.parse(stored);
      setUserData(data);
      
      const today = format(new Date(), 'yyyy-MM-dd');
      if (data.todayDate === today) {
        setTodayCount(data.todayCount || 0);
      } else {
        // New day, reset count
        setTodayCount(0);
        const updatedData = { ...data, todayCount: 0, todayDate: today };
        localStorage.setItem('spiritualCounter', JSON.stringify(updatedData));
        setUserData(updatedData);
      }
    }
    setLoading(false);
  }, []);

  const handleIncrement = () => {
    const newCount = todayCount + 1;
    setTodayCount(newCount);
    
    const updatedData = { ...userData, todayCount: newCount };
    localStorage.setItem('spiritualCounter', JSON.stringify(updatedData));
    setUserData(updatedData);
  };

  const handleComplete = () => {
    const today = format(new Date(), 'yyyy-MM-dd');
    const completedDates = userData.completedDates || [];
    
    // Check if today is already in completedDates
    if (!completedDates.includes(today)) {
      const updatedData = {
        ...userData,
        completedDates: [...completedDates, today],
        todayCount: 108
      };
      localStorage.setItem('spiritualCounter', JSON.stringify(updatedData));
      setUserData(updatedData);
    }
  };

  const handleReset = () => {
    const resetData = { ...userData, todayCount: 0 };
    localStorage.setItem('spiritualCounter', JSON.stringify(resetData));
    setUserData(resetData);
    setTodayCount(0);
  };

  if (loading || !userData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-8 h-8 border-4 border-orange-500 border-t-transparent rounded-full"
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen p-4 flex flex-col">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between mb-8"
      >
        <Link to="/">
          <button className="p-2 text-orange-600 hover:bg-orange-50 rounded-lg transition-colors">
            <ArrowLeft className="w-6 h-6" />
          </button>
        </Link>
        
        <motion.h1
          animate={{ scale: [1, 1.02, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-red-500 devanagari"
        >
          श्री राधे
        </motion.h1>
        
        <button
          onClick={handleReset}
          disabled={todayCount === 0}
          className="p-2 text-orange-600 hover:bg-orange-50 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <RotateCcw className="w-6 h-6" />
        </button>
      </motion.div>

      {/* Counter */}
      <div className="flex-1 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
        >
          <CounterButton
            count={todayCount}
            onIncrement={handleIncrement}
            onComplete={handleComplete}
          />
        </motion.div>
      </div>

      {/* Bottom info */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="flex justify-between items-center text-sm text-gray-500"
      >
        <span>Today: {format(new Date(), 'MMM d, yyyy')}</span>
        <span>{userData.username} 🙏</span>
      </motion.div>
    </div>
  );
}