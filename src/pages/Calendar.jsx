import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { format } from "date-fns";
import SpiritualCalendar from "../components/SpiritualCalendar";
import UserSetup from "../components/UserSetup";

export default function Calendar() {
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem('spiritualCounter');
    if (stored) {
      setUserData(JSON.parse(stored));
    }
    setLoading(false);
  }, []);

  const handleUserSetup = (data) => {
    setUserData(data);
  };

  const handleDateClick = (date) => {
    if (format(date, 'yyyy-MM-dd') === format(new Date(), 'yyyy-MM-dd')) {
      // Navigate to counter page
      window.location.href = '/counter';
    }
  };

  if (loading) {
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

  if (!userData) {
    return <UserSetup onUserSetup={handleUserSetup} />;
  }

  return (
    <div className="min-h-screen p-4 flex flex-col items-center justify-center">
      <div className="w-full max-w-md mx-auto space-y-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center space-y-4"
        >
          <motion.div
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-red-500 devanagari">
              श्री राधे
            </h1>
          </motion.div>
          <p className="text-gray-600 text-lg">Your Spiritual Journey</p>
        </motion.div>

        {/* Calendar */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
        >
          <SpiritualCalendar 
            completedDates={userData.completedDates || []}
            onDateClick={handleDateClick}
          />
        </motion.div>

        {/* Today's action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-center"
        >
          <Link to="/counter">
            <motion.button
              className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-8 py-4 rounded-2xl font-semibold text-lg shadow-lg transition-all duration-300"
              whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(255, 107, 53, 0.3)" }}
              whileTap={{ scale: 0.95 }}
            >
              Start Today's जाप ✨
            </motion.button>
          </Link>
        </motion.div>
      </div>

      {/* User name */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="fixed bottom-4 right-4 text-sm text-gray-500 bg-white/80 backdrop-blur-sm px-3 py-2 rounded-full shadow-lg"
      >
        {userData.username} 🙏
      </motion.div>
    </div>
  );
}