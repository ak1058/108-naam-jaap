import React, { useState } from "react";
import { Sparkles, User } from "lucide-react";
import { motion } from "framer-motion";

export default function UserSetup({ onUserSetup }) {
  const [username, setUsername] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (username.trim()) {
      const userData = {
        username: username.trim(),
        completedDates: [],
        todayCount: 0,
        todayDate: new Date().toISOString().split('T')[0]
      };
      localStorage.setItem('spiritualCounter', JSON.stringify(userData));
      onUserSetup(userData);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className="w-full max-w-md bg-white/90 backdrop-blur-sm shadow-2xl border-2 border-orange-200 rounded-lg">
          <div className="text-center space-y-4 pt-8 px-6">
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
              className="mx-auto w-16 h-16 bg-gradient-to-br from-orange-400 to-red-500 rounded-full flex items-center justify-center"
            >
              <Sparkles className="w-8 h-8 text-white" />
            </motion.div>
            
            <div className="space-y-2">
              <h1 className="text-2xl font-bold text-gray-800">नमस्ते 🙏</h1>
              <h2 className="text-xl font-semibold text-orange-600 devanagari">आध्यात्मिक यात्रा</h2>
              <p className="text-gray-600 text-sm">Begin your spiritual counting journey</p>
            </div>
          </div>

          <div className="p-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label htmlFor="username" className="text-sm font-medium text-gray-700 flex items-center gap-2">
                  <User className="w-4 h-4" />
                  Your Name
                </label>
                <input
                  id="username"
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full px-3 py-2 border-2 border-orange-200 rounded-md focus:border-orange-400 focus:outline-none transition-colors"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-semibold py-3 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                <motion.span
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  Start Your Journey ✨
                </motion.span>
              </button>
            </form>
          </div>
        </div>
      </motion.div>
    </div>
  );
}