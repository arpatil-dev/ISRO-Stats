import React from 'react';

const LaunchCard = ({ launch, onLearnMore }) => {
  const isSuccessful = launch.MissionStatus === 'MISSION SUCCESSFUL';
  
  return (
    <div className="group relative bg-gradient-to-br from-indigo-900/30 to-purple-900/30 backdrop-blur-sm border border-indigo-500/30 rounded-xl p-6 hover:border-indigo-400/60 transition-all duration-300 hover:shadow-[0_0_30px_rgba(99,102,241,0.3)] hover:scale-[1.02]">
      {/* Glow effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-500/0 via-purple-500/5 to-pink-500/0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      
      <div className="relative z-10">
        {/* Serial Number Badge */}
        <div className="absolute top-0 right-0 bg-gradient-to-r from-cyan-500 to-blue-500 text-white text-xs font-bold px-3 py-1 rounded-full">
          #{launch.SerialNumber}
        </div>
        
        {/* Mission Name */}
        <h3 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400 mb-3 pr-16">
          {launch.Name}
        </h3>
        
        {/* Details Grid */}
        <div className="space-y-2 text-sm">
          <div className="flex items-center gap-2">
            <span className="text-indigo-300">🚀</span>
            <span className="text-gray-400">Launch Type:</span>
            <span className="text-white font-medium">{launch.LaunchType}</span>
          </div>
          
          <div className="flex items-center gap-2">
            <span className="text-indigo-300">📦</span>
            <span className="text-gray-400">Payload:</span>
            <span className="text-white font-medium">{launch.Payload}</span>
          </div>
          
          <div className="flex items-center gap-2">
            <span className="text-indigo-300">📅</span>
            <span className="text-gray-400">Date:</span>
            <span className="text-white font-medium">
              {new Date(launch.LaunchDate).toLocaleDateString('en-US', { 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </span>
          </div>
          
          {/* Status Badge */}
          <div className="flex items-center gap-2 pt-2">
            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
              isSuccessful 
                ? 'bg-green-500/20 text-green-400 border border-green-500/30' 
                : 'bg-red-500/20 text-red-400 border border-red-500/30'
            }`}>
              {isSuccessful ? '✓ ' : '✗ '}
              {launch.MissionStatus}
            </span>
          </div>
        </div>
        
        {/* Learn More Link */}
        <button
          onClick={() => onLearnMore(launch.Link, launch.Name)}
          className="mt-4 inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 text-sm font-medium group/link"
        >
          Learn More 
          <span className="group-hover/link:translate-x-1 transition-transform">→</span>
        </button>
      </div>
    </div>
  );
};

export default LaunchCard;
