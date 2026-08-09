import React, { useState } from 'react';
import { Zap, Sparkles } from 'lucide-react';
import { audioEngine } from '../utils/audioEngine';

interface Vehicle {
  id: string;
  category: 'CAR' | 'BIKE';
  name: string;
  subtitle: string;
  image: string;
  hp: string;
  torque: string;
  zeroToHundred: string;
  topSpeed: string;
  weight: string;
  price: string;
}

const VEHICLES: Vehicle[] = [
  {
    id: 'm4',
    category: 'CAR',
    name: 'BMW M4 COMPETITION',
    subtitle: 'Twin-turbo inline 6 precision forged for high-velocity track performance.',
    image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1200&q=80',
    hp: '510 HP',
    torque: '650 Nm',
    zeroToHundred: '3.5s',
    topSpeed: '290 KM/H',
    weight: '1,725 kg',
    price: '₹1.53 CR',
  },
  {
    id: 'gt3rs',
    category: 'CAR',
    name: 'PORSCHE 911 GT3 RS',
    subtitle: 'Naturally aspirated 4.0L flat-6 with active aerodynamic rear wing.',
    image: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=1200&q=80',
    hp: '525 HP',
    torque: '465 Nm',
    zeroToHundred: '3.2s',
    topSpeed: '296 KM/H',
    weight: '1,450 kg',
    price: '₹3.50 CR',
  },
  {
    id: 'revuelto',
    category: 'CAR',
    name: 'LAMBORGHINI REVUELTO',
    subtitle: 'V12 hybrid HPEV generating over 1000 horsepower across all 4 wheels.',
    image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1200&q=80',
    hp: '1,015 HP',
    torque: '725 Nm',
    zeroToHundred: '2.5s',
    topSpeed: '350 KM/H',
    weight: '1,772 kg',
    price: '₹8.89 CR',
  },
  {
    id: 'panigale',
    category: 'BIKE',
    name: 'DUCATI PANIGALE V4 R',
    subtitle: 'Desmosedici Stradale R engine with MotoGP carbon winglet aerodynamic downforce.',
    image: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=1200&q=80',
    hp: '240.5 HP',
    torque: '112 Nm',
    zeroToHundred: '2.7s',
    topSpeed: '330 KM/H',
    weight: '165.5 kg',
    price: '₹69.90 LAKH',
  },
];

export const VehicleShowcase: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<'CAR' | 'BIKE'>('CAR');
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle>(VEHICLES[0]);

  const filteredVehicles = VEHICLES.filter((v) => v.category === selectedCategory);

  const handleSelectCategory = (cat: 'CAR' | 'BIKE') => {
    audioEngine.playClickSound();
    setSelectedCategory(cat);
    const first = VEHICLES.find((v) => v.category === cat);
    if (first) setSelectedVehicle(first);
  };

  const handleSelectVehicle = (v: Vehicle) => {
    audioEngine.playClickSound();
    setSelectedVehicle(v);
  };

  return (
    <section className="relative bg-[#0A0A0A] text-white py-24 px-6 border-t border-white/10 overflow-hidden">
      {/* Studio Radial Ambient Spotlights */}
      <div className="absolute top-0 right-1/4 w-full max-w-2xl h-[500px] bg-[radial-gradient(ellipse_at_center,_rgba(227,6,19,0.15)_0%,_transparent_70%)] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-full max-w-2xl h-[500px] bg-[radial-gradient(ellipse_at_center,_rgba(0,102,255,0.15)_0%,_transparent_70%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-12">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 border-b border-white/10 pb-8">
          <div>
            <div className="flex items-center gap-2 text-[#0066FF] font-mono text-xs tracking-widest uppercase font-bold mb-2">
              <Sparkles className="w-4 h-4 text-[#E30613]" />
              <span>// FEATURED FESTIVAL MACHINES</span>
            </div>
            <h2 className="font-bebas text-5xl sm:text-7xl tracking-wide uppercase bg-gradient-to-r from-white via-neutral-200 to-[#0066FF] bg-clip-text text-transparent">
              THE FOSS GARAGE
            </h2>
          </div>

          {/* Selector Tabs [ CAR ] [ BIKE ] */}
          <div className="flex items-center gap-3 bg-white/5 border border-white/15 p-1.5 rounded-2xl backdrop-blur-md">
            <button
              onClick={() => handleSelectCategory('CAR')}
              className={`px-6 py-2.5 rounded-xl font-orbitron font-bold text-xs uppercase tracking-wider transition-all ${
                selectedCategory === 'CAR'
                  ? 'bg-[#E30613] text-white shadow-[0_0_20px_rgba(227,6,19,0.6)]'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              🏎️ CARS
            </button>
            <button
              onClick={() => handleSelectCategory('BIKE')}
              className={`px-6 py-2.5 rounded-xl font-orbitron font-bold text-xs uppercase tracking-wider transition-all ${
                selectedCategory === 'BIKE'
                  ? 'bg-[#0066FF] text-white shadow-[0_0_20px_rgba(0,102,255,0.6)]'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              🏍️ BIKES
            </button>
          </div>
        </div>

        {/* Main 60/40 Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Stage (60% - 7 Cols) */}
          <div className="lg:col-span-7 space-y-6">
            {/* Main Stage Display Card */}
            <div className="relative rounded-3xl overflow-hidden glass-panel border border-white/20 p-4 sm:p-8 flex flex-col justify-between min-h-[420px] shadow-2xl group">
              {/* Vehicle Image */}
              <div className="relative w-full h-[320px] sm:h-[380px] rounded-2xl overflow-hidden">
                <img
                  src={selectedVehicle.image}
                  alt={selectedVehicle.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 filter drop-shadow-[0_20px_40px_rgba(0,0,0,0.9)]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent opacity-80" />
              </div>

              {/* Vehicle Selection Thumbnails Bar */}
              <div className="flex items-center gap-4 pt-4 overflow-x-auto">
                {filteredVehicles.map((v) => (
                  <button
                    key={v.id}
                    onClick={() => handleSelectVehicle(v)}
                    className={`px-4 py-2 rounded-xl font-mono text-xs uppercase tracking-wider border transition-all whitespace-nowrap ${
                      selectedVehicle.id === v.id
                        ? 'bg-white text-black font-bold border-white shadow-lg'
                        : 'bg-black/60 border-white/10 text-neutral-400 hover:border-white/30'
                    }`}
                  >
                    {v.name}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Specs Sheet (40% - 5 Cols) */}
          <div className="lg:col-span-5 space-y-6 glass-panel p-8 rounded-3xl border border-white/15 shadow-2xl">
            <div>
              <span className="font-mono text-xs text-[#E30613] tracking-widest uppercase font-bold block mb-1">
                // SPECIFICATION MATRIX
              </span>
              <h3 className="font-orbitron font-extrabold text-3xl sm:text-4xl text-white tracking-wide uppercase leading-tight">
                {selectedVehicle.name}
              </h3>
              <p className="font-inter text-neutral-400 text-xs sm:text-sm mt-2 leading-relaxed">
                {selectedVehicle.subtitle}
              </p>
            </div>

            {/* Spec Grid 2x3 */}
            <div className="grid grid-cols-2 gap-4 font-mono text-xs pt-4 border-t border-white/10">
              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <span className="text-neutral-500 uppercase block mb-1">HORSEPOWER</span>
                <span className="font-orbitron font-bold text-xl text-[#E30613]">{selectedVehicle.hp}</span>
              </div>

              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <span className="text-neutral-500 uppercase block mb-1">TORQUE</span>
                <span className="font-orbitron font-bold text-xl text-white">{selectedVehicle.torque}</span>
              </div>

              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <span className="text-neutral-500 uppercase block mb-1">0-100 KM/H</span>
                <span className="font-orbitron font-bold text-xl text-[#0066FF]">{selectedVehicle.zeroToHundred}</span>
              </div>

              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <span className="text-neutral-500 uppercase block mb-1">TOP SPEED</span>
                <span className="font-orbitron font-bold text-xl text-purple-400">{selectedVehicle.topSpeed}</span>
              </div>

              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <span className="text-neutral-500 uppercase block mb-1">KERB WEIGHT</span>
                <span className="font-orbitron font-bold text-xl text-neutral-200">{selectedVehicle.weight}</span>
              </div>

              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <span className="text-neutral-500 uppercase block mb-1">ESTIMATED PRICE</span>
                <span className="font-orbitron font-bold text-xl text-[#E30613]">{selectedVehicle.price}</span>
              </div>
            </div>

            {/* Rev Engine Sound Action */}
            <div className="pt-4 flex items-center justify-between">
              <button
                onClick={() => audioEngine.triggerEngineRev()}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#E30613] to-[#0066FF] text-white font-mono text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-[0_0_25px_rgba(227,6,19,0.5)] hover:scale-[1.02] transition-all"
              >
                <Zap className="w-4 h-4" />
                <span>REV THIS {selectedVehicle.category} ENGINE 🔊</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
