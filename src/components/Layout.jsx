import React from "react";

export default function Layout({ children }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-red-50 to-yellow-50 relative overflow-hidden">
      {/* Animated spiritual border */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-orange-400 via-red-500 to-yellow-400 animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-full h-2 bg-gradient-to-r from-yellow-400 via-red-500 to-orange-400 animate-pulse"></div>
        <div className="absolute top-0 left-0 w-2 h-full bg-gradient-to-b from-orange-400 via-red-500 to-yellow-400 animate-pulse"></div>
        <div className="absolute top-0 right-0 w-2 h-full bg-gradient-to-b from-yellow-400 via-red-500 to-orange-400 animate-pulse"></div>
      </div>
      
      {/* Decorative elements */}
      <div className="absolute top-10 left-10 w-20 h-20 border-2 border-orange-300 rounded-full opacity-30 animate-spin-slow"></div>
      <div className="absolute bottom-10 right-10 w-16 h-16 border-2 border-red-300 rounded-full opacity-30 animate-spin-slow" style={{ animationDelay: '1s' }}></div>
      <div className="absolute top-1/2 left-5 w-12 h-12 border-2 border-yellow-300 rounded-full opacity-20 animate-spin-slow" style={{ animationDelay: '2s' }}></div>
      
      {/* Main content */}
      <div className="relative z-10 min-h-screen">
        {children}
      </div>
    </div>
  );
}