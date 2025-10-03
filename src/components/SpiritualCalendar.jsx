import React from "react";
import { motion } from "framer-motion";
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isToday } from "date-fns";
import { CheckCircle2 } from "lucide-react";

export default function SpiritualCalendar({ completedDates, onDateClick }) {
  const today = new Date();
  const monthStart = startOfMonth(today);
  const monthEnd = endOfMonth(today);
  const monthDays = eachDayOfInterval({ start: monthStart, end: monthEnd });
  
  const isCompleted = (date) => {
    const dateStr = format(date, 'yyyy-MM-dd');
    return completedDates.includes(dateStr);
  };
  
  const isClickable = (date) => {
    return isToday(date);
  };
  
  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 shadow-2xl border-2 border-orange-100">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8"
      >
        <h2 className="text-3xl font-bold text-gray-800 mb-2 devanagari">आध्यात्मिक कैलेंडर</h2>
        <p className="text-orange-600 font-medium">{format(today, 'MMMM yyyy')}</p>
      </motion.div>
      
      <div className="grid grid-cols-7 gap-1 mb-4">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
          <div key={day} className="text-center text-sm font-semibold text-gray-500 p-2">
            {day}
          </div>
        ))}
      </div>
      
      <div className="grid grid-cols-7 gap-1">
        {monthDays.map((date, index) => {
          const completed = isCompleted(date);
          const clickable = isClickable(date);
          const todayDate = isToday(date);
          
          return (
            <motion.div
              key={date.toISOString()}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.02 }}
              className={`
                aspect-square flex items-center justify-center rounded-xl text-sm font-medium relative
                transition-all duration-300 cursor-pointer
                ${!isSameMonth(date, today) 
                  ? 'text-gray-300' 
                  : todayDate
                    ? 'bg-gradient-to-br from-orange-400 to-red-500 text-white shadow-lg transform scale-110'
                    : completed
                      ? 'bg-gradient-to-br from-green-400 to-emerald-500 text-white shadow-md'
                      : 'bg-gray-50 text-gray-700 hover:bg-orange-50'
                }
                ${clickable ? 'hover:scale-110' : ''}
              `}
              onClick={() => clickable && onDateClick(date)}
              whileHover={clickable ? { scale: 1.15 } : {}}
              whileTap={clickable ? { scale: 1.05 } : {}}
            >
              <span className="relative z-10">{format(date, 'd')}</span>
              
              {completed && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1 -right-1"
                >
                  <CheckCircle2 className="w-4 h-4 text-white" />
                </motion.div>
              )}
              
              {todayDate && (
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute inset-0 bg-gradient-to-br from-orange-400 to-red-500 rounded-xl opacity-20"
                />
              )}
            </motion.div>
          );
        })}
      </div>
      
      <div className="mt-8 flex justify-center items-center gap-6 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-gradient-to-br from-green-400 to-emerald-500 rounded"></div>
          <span className="text-gray-600">Completed</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-gradient-to-br from-orange-400 to-red-500 rounded"></div>
          <span className="text-gray-600">Today</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-gray-50 border rounded"></div>
          <span className="text-gray-600">Pending</span>
        </div>
      </div>
    </div>
  );
}