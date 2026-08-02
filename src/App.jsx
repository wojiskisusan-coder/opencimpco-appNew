import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  TrendingUp, 
  Users, 
  Zap, 
  DollarSign,
  Filter,
  Download,
  Settings,
  Sparkles
} from 'lucide-react';

// Metric card component
const MetricCard = ({ icon: Icon, title, value, growth, delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay }}
    whileHover={{ 
      y: -8, 
      scale: 1.02,
      boxShadow: "0 0 30px rgba(168, 85, 247, 0.25)"
    }}
    className="relative bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-2xl p-6 overflow-hidden"
  >
    {/* Glow effect */}
    <div className="absolute -inset-px bg-gradient-to-br from-purple-500/10 via-transparent to-cyan-500/10 rounded-2xl blur-lg" />
    
    <div className="relative flex items-start justify-between">
      <div className="p-3 rounded-xl bg-gradient-to-br from-purple-500/20 to-indigo-500/20">
        <Icon className="h-6 w-6 text-cyan-400" />
      </div>
      
      <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-medium flex items-center">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mr-1.5 animate-pulse" />
        {growth}
      </span>
    </div>
    
    <div className="mt-6">
      <p className="text-slate-400 text-sm">{title}</p>
      <p className="text-2xl font-bold text-white mt-1">{value}</p>
    </div>
  </motion.div>
);

// Shimmer button component
const ShimmerButton = ({ children, onClick, disabled }) => (
  <motion.button
    whileHover={{ scale: 1.03 }}
    whileTap={{ scale: 0.98 }}
    onClick={onClick}
    disabled={disabled}
    className="relative px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600/30 to-cyan-600/30 border border-white/10 overflow-hidden group"
  >
    {/* Shimmer effect */}
    <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_0%,rgba(255,255,255,0.2)_50%,transparent_100%)] animate-shimmer" />
    
    <div className="relative flex items-center justify-center gap-2 text-white font-medium">
      <Sparkles className="h-4 w-4" />
      {children}
    </div>
  </motion.button>
);

export default function App() {
  const [showSkeleton, setShowSkeleton] = useState(false);
  
  return (
    <div className="min-h-screen bg-slate-950 p-6">
      <style jsx global>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        .animate-shimmer {
          animation: shimmer 1.5s infinite;
        }
      `}</style>
      
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-bold text-white">Analytics Dashboard</h1>
            <div className="flex items-center mt-1">
              <span className="w-2 h-2 rounded-full bg-emerald-400 mr-2 animate-pulse" />
              <span className="text-slate-400 text-sm">Live data</span>
            </div>
          </div>
          
          <div className="flex gap-2">
            <button className="p-2 rounded-lg bg-white/[0.03] backdrop-blur-xl border border-white/10 hover:bg-white/[0.06] transition-colors">
              <Filter className="h-5 w-5 text-slate-400" />
            </button>
            <button className="p-2 rounded-lg bg-white/[0.03] backdrop-blur-xl border border-white/10 hover:bg-white/[0.06] transition-colors">
              <Download className="h-5 w-5 text-slate-400" />
            </button>
            <button className="p-2 rounded-lg bg-white/[0.03] backdrop-blur-xl border border-white/10 hover:bg-white/[0.06] transition-colors">
              <Settings className="h-5 w-5 text-slate-400" />
            </button>
          </div>
        </div>
        
        {/* Toggle for skeleton */}
        <div className="flex justify-end mb-6">
          <label className="flex items-center cursor-pointer">
            <div className="relative">
              <input 
                type="checkbox" 
                className="sr-only" 
                checked={showSkeleton}
                onChange={() => setShowSkeleton(!showSkeleton)}
              />
              <div className={`block w-14 h-8 rounded-full ${showSkeleton ? 'bg-cyan-500' : 'bg-slate-700'}`}></div>
              <div className={`absolute left-1 top-1 bg-white w-6 h-6 rounded-full transition-transform ${showSkeleton ? 'transform translate-x-6' : ''}`}></div>
            </div>
            <div className="ml-3 text-slate-400 text-sm font-medium">
              Loading Skeleton
            </div>
          </label>
        </div>
        
        {/* Main content */}
        <AnimatePresence mode="wait">
          {showSkeleton ? (
            <motion.div 
              key="skeleton"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
            >
              {[...Array(4)].map((_, i) => (
                <div 
                  key={i}
                  className="bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-2xl p-6 animate-pulse"
                >
                  <div className="h-6 bg-slate-800 rounded w-1/3 mb-4"></div>
                  <div className="h-8 bg-slate-800 rounded w-1/2 mb-2"></div>
                  <div className="h-4 bg-slate-800 rounded w-1/4"></div>
                </div>
              ))}
            </motion.div>
          ) : (
            <motion.div 
              key="content"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
            >
              <MetricCard 
                icon={TrendingUp} 
                title="Conversion Rate" 
                value="24.7%" 
                growth="+12.3%" 
                delay={0.1} 
              />
              <MetricCard 
                icon={Users} 
                title="Active Users" 
                value="12.4K" 
                growth="+8.2%" 
                delay={0.2} 
              />
              <MetricCard 
                icon={Zap} 
                title="Avg. Session" 
                value="4m 32s" 
                growth="+2.1%" 
                delay={0.3} 
              />
              <MetricCard 
                icon={DollarSign} 
                title="Revenue" 
                value="$24.8K" 
                growth="+18.7%" 
                delay={0.4} 
              />
            </motion.div>
          )}
        </AnimatePresence>
        
        {/* Chart area */}
        <div className="bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-2xl p-6 mb-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-semibold text-white">Performance Overview</h2>
            <span className="text-slate-400 text-sm">Last 30 days</span>
          </div>
          
          <div className="h-64 flex items-center justify-center rounded-xl bg-gradient-to-br from-slate-900/50 to-slate-950 border border-white/5">
            <div className="relative w-full h-48">
              {/* Gradient area under line */}
              <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-cyan-500/20 to-transparent rounded-t-lg" />
              
              {/* Trend line */}
              <svg 
                viewBox="0 0 100 50" 
                className="absolute bottom-0 left-0 w-full h-32"
                preserveAspectRatio="none"
              >
                <path 
                  d="M 0 40 Q 20 20 40 30 T 100 10" 
                  stroke="url(#gradient)" 
                  strokeWidth="2" 
                  fill="none"
                />
                <defs>
                  <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#a855f7" />
                    <stop offset="100%" stopColor="#22d3ee" />
                  </linearGradient>
                </defs>
              </svg>
              
              {/* Data points */}
              <div className="absolute bottom-10 left-1/4 w-3 h-3 rounded-full bg-cyan-400" />
              <div className="absolute bottom-20 left-1/2 w-3 h-3 rounded-full bg-purple-400" />
              <div className="absolute bottom-5 right-1/4 w-3 h-3 rounded-full bg-indigo-400" />
            </div>
          </div>
        </div>
        
        {/* CTA Section */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <div>
            <h3 className="text-lg font-semibold text-white">Unlock Advanced Analytics</h3>
            <p className="text-slate-400 text-sm mt-1">
              Get real-time insights with our Pro plan
            </p>
          </div>
          <ShimmerButton>Upgrade Plan</ShimmerButton>
        </div>
      </div>
    </div>
  );
}
