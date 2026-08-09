import React from 'react';
import { MapPin, Navigation, Car, Train, Hotel, ArrowUpRight } from 'lucide-react';
import { audioEngine } from '../utils/audioEngine';

export const VenueSection: React.FC = () => {
  return (
    <section id="venue-section" className="relative bg-[#0A0A0A] text-white py-24 px-6 border-t border-white/10 overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left Side: Venue Information */}
        <div className="space-y-8">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-[#0066FF] font-mono text-xs tracking-widest uppercase font-bold">
              <MapPin className="w-4 h-4 text-[#E30613]" />
              <span>// FESTIVAL VENUE & LOCATION</span>
            </div>
            <h2 className="font-bebas text-5xl sm:text-7xl tracking-wide uppercase bg-gradient-to-r from-white via-neutral-200 to-[#E30613] bg-clip-text text-transparent">
              THE ARENA AWAITS
            </h2>
            <h3 className="font-orbitron font-extrabold text-2xl text-[#E30613]">
              MAHALAKSHMI RACE COURSE
            </h3>
            <p className="font-inter text-neutral-400 text-sm">
              Mahalakshmi, Mumbai, Maharashtra 400034, India
            </p>
          </div>

          {/* Venue Feature Details */}
          <div className="grid grid-cols-2 gap-4 font-mono text-xs">
            <div className="p-4 rounded-2xl glass-panel border border-white/10 space-y-1">
              <div className="flex items-center gap-2 text-[#0066FF]">
                <Navigation className="w-4 h-4" />
                <span className="text-neutral-500 uppercase">AIRPORT DISTANCE</span>
              </div>
              <span className="font-orbitron font-bold text-lg text-white block">12 KM (30 MINS)</span>
            </div>

            <div className="p-4 rounded-2xl glass-panel border border-white/10 space-y-1">
              <div className="flex items-center gap-2 text-[#E30613]">
                <Car className="w-4 h-4" />
                <span className="text-neutral-500 uppercase">PARKING CAPACITY</span>
              </div>
              <span className="font-orbitron font-bold text-lg text-white block">5,000+ VEHICLES</span>
            </div>

            <div className="p-4 rounded-2xl glass-panel border border-white/10 space-y-1">
              <div className="flex items-center gap-2 text-purple-400">
                <Train className="w-4 h-4" />
                <span className="text-neutral-500 uppercase">NEAREST METRO</span>
              </div>
              <span className="font-orbitron font-bold text-lg text-white block">MAHALAKSHMI STA.</span>
            </div>

            <div className="p-4 rounded-2xl glass-panel border border-white/10 space-y-1">
              <div className="flex items-center gap-2 text-green-400">
                <Hotel className="w-4 h-4" />
                <span className="text-neutral-500 uppercase">HOTEL PARTNERS</span>
              </div>
              <span className="font-orbitron font-bold text-lg text-white block">5-STAR LUXURY</span>
            </div>
          </div>

          <a
            href="https://maps.google.com/?q=Mahalakshmi+Race+Course+Mumbai"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => audioEngine.playClickSound()}
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-[#E30613] to-[#0066FF] text-white font-orbitron font-bold text-xs uppercase tracking-wider shadow-[0_0_30px_rgba(227,6,19,0.6)] hover:scale-105 transition-all"
          >
            GET GOOGLE MAPS DIRECTIONS
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        {/* Right Side: Dark Themed Interactive Map Box */}
        <div className="relative rounded-3xl overflow-hidden glass-panel border border-white/20 h-[480px] p-6 shadow-2xl flex flex-col justify-between group">
          {/* Map Grid Backdrop Simulation */}
          <div className="absolute inset-0 bg-[#0E0E14] grain-overlay opacity-80" />

          {/* Map Radar Pulse Ring & Pin */}
          <div className="relative z-10 my-auto flex flex-col items-center justify-center space-y-4">
            <div className="relative flex items-center justify-center">
              <div className="w-24 h-24 rounded-full bg-[#E30613]/20 border border-[#E30613] animate-ping" />
              <div className="absolute w-14 h-14 rounded-full bg-[#0066FF]/30 border border-[#0066FF] animate-pulse" />
              <div className="absolute w-12 h-12 rounded-full bg-[#E30613] text-white flex items-center justify-center shadow-[0_0_30px_#E30613]">
                <MapPin className="w-6 h-6 fill-white" />
              </div>
            </div>

            <div className="text-center space-y-1">
              <span className="font-orbitron font-extrabold text-xl text-white tracking-widest uppercase">
                MAHALAKSHMI RACE COURSE
              </span>
              <span className="font-mono text-xs text-[#0066FF] block">
                LAT: 18.9827° N // LON: 72.8258° E
              </span>
            </div>
          </div>

          <div className="relative z-10 flex items-center justify-between font-mono text-xs text-neutral-400 pt-4 border-t border-white/10">
            <span>MUMBAI, MAHARASHTRA</span>
            <span className="text-[#E30613] font-bold">[ LIVE GPS MATRIX ]</span>
          </div>
        </div>
      </div>
    </section>
  );
};
