import React from 'react';

const SpacecraftCard = ({ spacecraft, onLearnMore }) => {
  const isSuccessful = spacecraft.missionStatus === 'MISSION SUCCESSFUL';
  
  return (
    <div className="group relative bg-gradient-to-br from-purple-900/30 to-pink-900/30 backdrop-blur-sm border border-purple-500/30 rounded-xl p-6 hover:border-purple-400/60 transition-all duration-300 hover:shadow-[0_0_30px_rgba(168,85,247,0.3)] hover:scale-[1.02]">
      {/* Glow effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-purple-500/0 via-pink-500/5 to-orange-500/0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      
      <div className="relative z-10">
        {/* Serial Number Badge */}
        <div className="absolute top-0 right-0 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs font-bold px-3 py-1 rounded-full">
          #{spacecraft.serialNumber}
        </div>
        
        {/* Spacecraft Name */}
        <h3 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 mb-3 pr-16">
          {spacecraft.name}
        </h3>
        
        {/* Details Grid */}
        <div className="space-y-2 text-sm">
          <div className="flex items-center gap-2">
            <span className="text-purple-300">🛰️</span>
            <span className="text-gray-400">Launch Vehicle:</span>
            <span className="text-white font-medium text-xs">{spacecraft.launchVehicle}</span>
          </div>
          
          {spacecraft.orbitType && (
            <div className="flex items-center gap-2">
              <span className="text-purple-300">🌍</span>
              <span className="text-gray-400">Orbit:</span>
              <span className="text-white font-medium text-xs">{spacecraft.orbitType}</span>
            </div>
          )}
          
          <div className="flex items-center gap-2">
            <span className="text-purple-300">🎯</span>
            <span className="text-gray-400">Application:</span>
            <span className="text-white font-medium text-xs">{spacecraft.application}</span>
          </div>
          
          <div className="flex items-center gap-2">
            <span className="text-purple-300">📅</span>
            <span className="text-gray-400">Launch Date:</span>
            <span className="text-white font-medium">
              {new Date(spacecraft.launchDate).toLocaleDateString('en-US', { 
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
              {spacecraft.missionStatus}
            </span>
          </div>
        </div>
        
        {/* Learn More Link */}
        <button
          onClick={() => onLearnMore(spacecraft.link, spacecraft.name)}
          className="mt-4 inline-flex items-center gap-2 text-purple-400 hover:text-purple-300 text-sm font-medium group/link"
        >
          Learn More 
          <span className="group-hover/link:translate-x-1 transition-transform">→</span>
        </button>
      </div>
    </div>
  );
};

export default SpacecraftCard;
