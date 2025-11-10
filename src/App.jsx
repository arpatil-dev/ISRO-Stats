import { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';
import LaunchCard from './components/LaunchCard';
import SpacecraftCard from './components/SpacecraftCard';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorMessage from './components/ErrorMessage';
import SearchBar from './components/SearchBar';
import Modal from './components/Modal';

function App() {
  const [activeTab, setActiveTab] = useState('launches');
  const [launches, setLaunches] = useState([]);
  const [spacecraft, setSpacecraft] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [modalUrl, setModalUrl] = useState('');
  const [modalTitle, setModalTitle] = useState('');

  const fetchData = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const [launchesRes, spacecraftRes] = await Promise.all([
        axios.get('https://services.isrostats.in/api/launches'),
        axios.get('https://services.isrostats.in/api/spacecraft')
      ]);
      
      setLaunches(launchesRes.data);
      setSpacecraft(spacecraftRes.data);
    } catch (err) {
      setError(err.message || 'Failed to fetch data from ISRO API');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && searchQuery) {
        setSearchQuery('');
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [searchQuery]);

  const handleLearnMore = (url, title) => {
    setModalUrl(url);
    setModalTitle(title);
    setModalOpen(true);
  };

  // Filter launches based on search query
  const filteredLaunches = launches.filter((launch) => {
    const query = searchQuery.toLowerCase();
    return (
      launch.Name.toLowerCase().includes(query) ||
      launch.LaunchType.toLowerCase().includes(query) ||
      launch.Payload.toLowerCase().includes(query) ||
      launch.LaunchDate.includes(query) ||
      launch.SerialNumber.includes(query) ||
      launch.MissionStatus.toLowerCase().includes(query)
    );
  });

  // Filter spacecraft based on search query
  const filteredSpacecraft = spacecraft.filter((craft) => {
    const query = searchQuery.toLowerCase();
    return (
      craft.name.toLowerCase().includes(query) ||
      craft.launchVehicle.toLowerCase().includes(query) ||
      (craft.orbitType && craft.orbitType.toLowerCase().includes(query)) ||
      craft.application.toLowerCase().includes(query) ||
      craft.launchDate.includes(query) ||
      craft.serialNumber.includes(query) ||
      craft.missionStatus.toLowerCase().includes(query)
    );
  });

  const stats = {
    totalLaunches: launches.length,
    successfulLaunches: launches.filter(l => l.MissionStatus === 'MISSION SUCCESSFUL').length,
    totalSpacecraft: spacecraft.length,
    successfulSpacecraft: spacecraft.filter(s => s.missionStatus === 'MISSION SUCCESSFUL').length,
  };

  return (
    <div className="min-h-screen bg-space text-white relative overflow-hidden">
      {/* Animated stars background */}
      <div className="stars"></div>
      <div className="stars2"></div>
      <div className="stars3"></div>

      {/* Header */}
      <header className="relative z-10 bg-gradient-to-b from-black/50 to-transparent backdrop-blur-sm border-b border-indigo-500/20">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center mb-8">
            <h1 className="text-5xl md:text-7xl font-bold mb-4">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 animate-gradient">
                ISRO
              </span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-500 to-orange-500">
                {' '}Stats
              </span>
            </h1>
            <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto">
              Explore India's remarkable journey in space exploration 🚀
            </p>
          </div>

          {/* Stats Cards */}
          {!loading && !error && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <div className="bg-gradient-to-br from-cyan-900/40 to-blue-900/40 backdrop-blur-sm border border-cyan-500/30 rounded-lg p-4 text-center hover:scale-105 transition-transform">
                <div className="text-3xl font-bold text-cyan-400">{stats.totalLaunches}</div>
                <div className="text-sm text-gray-300 mt-1">Total Launches</div>
              </div>
              <div className="bg-gradient-to-br from-green-900/40 to-emerald-900/40 backdrop-blur-sm border border-green-500/30 rounded-lg p-4 text-center hover:scale-105 transition-transform">
                <div className="text-3xl font-bold text-green-400">{stats.successfulLaunches}</div>
                <div className="text-sm text-gray-300 mt-1">Successful Launches</div>
              </div>
              <div className="bg-gradient-to-br from-purple-900/40 to-pink-900/40 backdrop-blur-sm border border-purple-500/30 rounded-lg p-4 text-center hover:scale-105 transition-transform">
                <div className="text-3xl font-bold text-purple-400">{stats.totalSpacecraft}</div>
                <div className="text-sm text-gray-300 mt-1">Total Spacecraft</div>
              </div>
              <div className="bg-gradient-to-br from-orange-900/40 to-red-900/40 backdrop-blur-sm border border-orange-500/30 rounded-lg p-4 text-center hover:scale-105 transition-transform">
                <div className="text-3xl font-bold text-orange-400">
                  {((stats.successfulLaunches / stats.totalLaunches) * 100).toFixed(1)}%
                </div>
                <div className="text-sm text-gray-300 mt-1">Success Rate</div>
              </div>
            </div>
          )}

          {/* Tab Navigation */}
          <div className="flex justify-center gap-4">
            <button
              onClick={() => setActiveTab('launches')}
              className={`px-8 py-3 rounded-lg font-semibold transition-all duration-300 ${
                activeTab === 'launches'
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-[0_0_20px_rgba(6,182,212,0.5)]'
                  : 'bg-white/10 text-gray-300 hover:bg-white/20 border border-white/20'
              }`}
            >
              🚀 Launches ({filteredLaunches.length})
            </button>
            <button
              onClick={() => setActiveTab('spacecraft')}
              className={`px-8 py-3 rounded-lg font-semibold transition-all duration-300 ${
                activeTab === 'spacecraft'
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-[0_0_20px_rgba(168,85,247,0.5)]'
                  : 'bg-white/10 text-gray-300 hover:bg-white/20 border border-white/20'
              }`}
            >
              🛰️ Spacecraft ({filteredSpacecraft.length})
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 container mx-auto px-4 py-12">
        {loading && <LoadingSpinner />}
        
        {error && <ErrorMessage message={error} onRetry={fetchData} />}
        
        {!loading && !error && (
          <>
            <SearchBar 
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              placeholder={
                activeTab === 'launches' 
                  ? "Search launches by name, type, payload, year..." 
                  : "Search spacecraft by name, vehicle, orbit, application, year..."
              }
            />

            {(activeTab === 'launches' ? filteredLaunches : filteredSpacecraft).length === 0 && searchQuery ? (
              <div className="text-center py-20">
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="text-2xl font-bold text-gray-300 mb-2">No results found</h3>
                <p className="text-gray-400">Try adjusting your search query</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {activeTab === 'launches' && filteredLaunches.map((launch) => (
                  <LaunchCard key={launch.UUID} launch={launch} onLearnMore={handleLearnMore} />
                ))}
                
                {activeTab === 'spacecraft' && filteredSpacecraft.map((craft) => (
                  <SpacecraftCard key={craft._id} spacecraft={craft} onLearnMore={handleLearnMore} />
                ))}
              </div>
            )}
          </>
        )}
      </main>

      {/* Modal */}
      <Modal 
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        url={modalUrl}
        title={modalTitle}
      />

      {/* Footer */}
      <footer className="relative z-10 mt-20 py-8 text-center text-gray-400 border-t border-indigo-500/20 bg-black/30 backdrop-blur-sm">
        <p className="mb-2">Data provided by ISRO Stats API</p>
        <p className="text-sm">🇮🇳 Proudly showcasing India's space achievements</p>
      </footer>
    </div>
  );
}

export default App;
