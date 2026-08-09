import React, { useState } from 'react';
import { Disc, Play } from 'lucide-react';
import { audioEngine } from '../utils/audioEngine';

interface Artist {
  id: string;
  name: string;
  genre: string;
  setTime: string;
  stage: string;
  image: string;
  isHeadliner?: boolean;
}

const ARTISTS: Artist[] = [
  {
    id: 'garrix',
    name: 'MARTIN GARRIX',
    genre: 'PROGRESSIVE HOUSE / EDM',
    setTime: 'NOV 17 // 10:30 PM',
    stage: 'MAIN SPEED STAGE',
    image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=800&q=80',
    isHeadliner: true,
  },
  {
    id: 'charlotte',
    name: 'CHARLOTTE DE WITTE',
    genre: 'PEAK TIME TECHNO',
    setTime: 'NOV 16 // 11:00 PM',
    stage: 'THE ARENA STAGE',
    image: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=800&q=80',
    isHeadliner: true,
  },
  {
    id: 'armin',
    name: 'ARMIN VAN BUUREN',
    genre: 'STATE OF TRANCE',
    setTime: 'NOV 15 // 10:00 PM',
    stage: 'MAIN SPEED STAGE',
    image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'hardwell',
    name: 'HARDWELL',
    genre: 'BIG ROOM TECHNO',
    setTime: 'NOV 17 // 08:30 PM',
    stage: 'MAIN SPEED STAGE',
    image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'carlcox',
    name: 'CARL COX',
    genre: 'PURE TECHNO & HOUSE',
    setTime: 'NOV 16 // 09:00 PM',
    stage: 'PADDOCK CLUB STAGE',
    image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'peggy',
    name: 'PEGGY GOU',
    genre: 'ACID HOUSE / DISCO',
    setTime: 'NOV 15 // 08:00 PM',
    stage: 'PADDOCK CLUB STAGE',
    image: 'https://images.unsplash.com/photo-1571266028243-3716f02d2d2e?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'fisher',
    name: 'FISHER',
    genre: 'TECH HOUSE',
    setTime: 'NOV 17 // 06:30 PM',
    stage: 'THE ARENA STAGE',
    image: 'https://images.unsplash.com/photo-1598387993441-a364f854c3e1?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'boris',
    name: 'BORIS BREJCHA',
    genre: 'HIGH-TECH MINIMAL',
    setTime: 'NOV 16 // 07:00 PM',
    stage: 'THE ARENA STAGE',
    image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=800&q=80',
  },
];

export const LineupSection: React.FC = () => {
  const [activeStage, setActiveStage] = useState<string>('ALL');

  const filteredArtists = activeStage === 'ALL'
    ? ARTISTS
    : ARTISTS.filter((a) => a.stage === activeStage);

  return (
    <section id="lineup-section" className="relative bg-[#0A0A0A] text-white py-24 px-6 border-t border-white/10 overflow-hidden">
      {/* Radial Background Orbs */}
      <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-[#E30613]/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/3 w-96 h-96 bg-[#0066FF]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-8">
          <div>
            <div className="flex items-center gap-2 text-[#0066FF] font-mono text-xs tracking-widest uppercase font-bold mb-2">
              <Disc className="w-4 h-4 text-[#E30613] animate-spin" style={{ animationDuration: '8s' }} />
              <span>// THE HEADLINERS</span>
            </div>
            <h2 className="font-bebas text-5xl sm:text-7xl tracking-wide uppercase bg-gradient-to-r from-white via-neutral-200 to-[#E30613] bg-clip-text text-transparent">
              THE SOUND ARCHITECTS
            </h2>
            <p className="font-inter text-neutral-400 text-sm mt-1">
              20+ World-Class Artists. 3 Custom Stages. 500kW Pure Bass Energy.
            </p>
          </div>

          {/* Stage Filter Tabs */}
          <div className="flex flex-wrap items-center gap-2 bg-white/5 border border-white/15 p-1.5 rounded-2xl backdrop-blur-md">
            {['ALL', 'MAIN SPEED STAGE', 'THE ARENA STAGE', 'PADDOCK CLUB STAGE'].map((stage) => (
              <button
                key={stage}
                onClick={() => {
                  audioEngine.playClickSound();
                  setActiveStage(stage);
                }}
                className={`px-4 py-2 rounded-xl font-mono text-xs uppercase tracking-wider transition-all ${
                  activeStage === stage
                    ? 'bg-[#E30613] text-white font-bold shadow-[0_0_15px_rgba(227,6,19,0.5)]'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                {stage === 'ALL' ? 'ALL STAGES' : stage.replace(' STAGE', '')}
              </button>
            ))}
          </div>
        </div>

        {/* Artist Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredArtists.map((artist) => (
            <div
              key={artist.id}
              onClick={() => {
                audioEngine.toggleDjBeats();
              }}
              className={`relative rounded-2xl overflow-hidden glass-panel border border-white/15 p-4 flex flex-col justify-between group cursor-pointer hover:border-[#E30613] transition-all duration-500 hover:-translate-y-2 shadow-2xl ${
                artist.isHeadliner ? 'sm:col-span-2 lg:col-span-2' : ''
              }`}
            >
              {/* Headliner Badge */}
              {artist.isHeadliner && (
                <div className="absolute top-6 left-6 z-20 px-3 py-1 rounded-full bg-[#E30613] text-white font-orbitron font-extrabold text-[10px] uppercase tracking-widest shadow-[0_0_15px_#E30613]">
                  ⭐ HEADLINER
                </div>
              )}

              {/* Artist Photo */}
              <div className="relative w-full h-[280px] sm:h-[320px] rounded-xl overflow-hidden mb-4">
                <img
                  src={artist.image}
                  alt={artist.name}
                  className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent opacity-80" />

                {/* Play Beat Overlay Button */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/40 backdrop-blur-xs">
                  <div className="w-14 h-14 rounded-full bg-[#E30613] text-white flex items-center justify-center shadow-[0_0_30px_#E30613] group-hover:scale-110 transition-transform">
                    <Play className="w-6 h-6 fill-white translate-x-0.5" />
                  </div>
                </div>
              </div>

              {/* Artist Info */}
              <div className="space-y-1">
                <span className="font-mono text-[10px] text-[#0066FF] tracking-widest uppercase font-bold block">
                  {artist.genre}
                </span>
                <h3 className="font-orbitron font-extrabold text-2xl text-white tracking-wide uppercase group-hover:text-[#E30613] transition-colors">
                  {artist.name}
                </h3>
                <div className="flex items-center justify-between font-mono text-xs text-neutral-400 pt-2 border-t border-white/10 mt-2">
                  <span>{artist.setTime}</span>
                  <span className="text-neutral-500">{artist.stage}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Background Animated Equalizer Bars (40 vertical bars) */}
        <div className="pt-12 border-t border-white/10 flex items-end justify-center gap-1 sm:gap-2 h-24 px-4 overflow-hidden">
          {Array.from({ length: 40 }).map((_, idx) => {
            const isRed = idx % 2 === 0;
            return (
              <span
                key={idx}
                className={`w-1.5 rounded-t-full transition-all ${
                  isRed
                    ? 'bg-[#E30613] shadow-[0_0_10px_#E30613]'
                    : 'bg-[#0066FF] shadow-[0_0_10px_#0066FF]'
                } animate-pulse`}
                style={{
                  height: `${Math.floor(Math.random() * 70) + 15}%`,
                  animationDuration: `${(Math.random() * 0.8 + 0.4).toFixed(2)}s`,
                  animationDelay: `${(idx * 0.05).toFixed(2)}s`,
                }}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
};
