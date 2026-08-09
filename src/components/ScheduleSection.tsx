import React, { useState } from 'react';
import { Calendar, Clock, MapPin, Disc, Flame, Flag, Sparkles } from 'lucide-react';
import { audioEngine } from '../utils/audioEngine';

interface ScheduleItem {
  time: string;
  title: string;
  location: string;
  category: 'CARS' | 'MUSIC' | 'RACE' | 'PARTY';
  icon: typeof Flame;
}

const SCHEDULE_DATA: Record<string, ScheduleItem[]> = {
  DAY01: [
    { time: '12:00 PM', title: 'GATES OPEN & PADDOCK REGISTRATION', location: 'Main Entrance Arena', category: 'CARS', icon: Calendar },
    { time: '02:00 PM', title: 'SUPERCAR PARADE & HYPERCAR UNVEILING', location: 'Grand Boulevard Track', category: 'CARS', icon: Flame },
    { time: '05:00 PM', title: 'PEGGY GOU // SUNSET ACID HOUSE', location: 'Paddock Club Stage', category: 'MUSIC', icon: Disc },
    { time: '08:00 PM', title: 'NIGHT QUALIFYING DRAG RACES', location: 'Speed Arena Dragway', category: 'RACE', icon: Flag },
    { time: '10:00 PM', title: 'ARMIN VAN BUUREN // STATE OF TRANCE', location: 'Main Speed Stage', category: 'MUSIC', icon: Sparkles },
    { time: '02:00 AM', title: 'VIP MIDNIGHT AFTERPARTY', location: 'Club FOSS Lounge', category: 'PARTY', icon: Disc },
  ],
  DAY02: [
    { time: '01:00 PM', title: 'SUPERBIKE EXHIBITION & DRIFT SHOW', location: 'Grand Boulevard Track', category: 'CARS', icon: Flame },
    { time: '04:00 PM', title: 'SOUND SYSTEM BATTLE // 500KW SUB SHOWDOWN', location: 'Arena Bass Stage', category: 'MUSIC', icon: Disc },
    { time: '07:00 PM', title: 'BORIS BREJCHA // HIGH-TECH MINIMAL', location: 'The Arena Stage', category: 'MUSIC', icon: Sparkles },
    { time: '09:00 PM', title: 'CARL COX // TECHNO LEGEND SET', location: 'Paddock Club Stage', category: 'MUSIC', icon: Disc },
    { time: '11:00 PM', title: 'CHARLOTTE DE WITTE // PEAK TIME TECHNO', location: 'Main Speed Stage', category: 'MUSIC', icon: Sparkles },
    { time: '02:30 AM', title: 'UNDERGROUND CIRCUIT AFTERPARTY', location: 'Club FOSS Underground', category: 'PARTY', icon: Disc },
  ],
  DAY03: [
    { time: '02:00 PM', title: 'HYPERCAR FINALS & TIME ATTACK LAP', location: 'Grand Boulevard Track', category: 'RACE', icon: Flag },
    { time: '04:30 PM', title: 'FISHER // TECH HOUSE SUNSET PARTY', location: 'The Arena Stage', category: 'MUSIC', icon: Disc },
    { time: '06:30 PM', title: 'HARDWELL // BIG ROOM TECHNO ANTHEMS', location: 'Main Speed Stage', category: 'MUSIC', icon: Sparkles },
    { time: '08:30 PM', title: 'DRAG RACE GRAND FINALS & TROPHY PRESENTATION', location: 'Speed Arena Dragway', category: 'RACE', icon: Flag },
    { time: '10:30 PM', title: 'MARTIN GARRIX // CLOSING HEADLINER SHOW', location: 'Main Speed Stage', category: 'MUSIC', icon: Sparkles },
    { time: '01:00 AM', title: 'LASER FINALE & CHAMPAGNE PYRO SPECTACLE', location: 'Festival Grounds', category: 'PARTY', icon: Flame },
  ],
};

export const ScheduleSection: React.FC = () => {
  const [activeDay, setActiveDay] = useState<'DAY01' | 'DAY02' | 'DAY03'>('DAY01');

  const items = SCHEDULE_DATA[activeDay];

  return (
    <section id="schedule-section" className="relative bg-[#111111] text-white py-24 px-6 border-t border-white/10 overflow-hidden">
      <div className="max-w-5xl mx-auto space-y-12">
        {/* Section Header */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/15 bg-white/5 font-mono text-xs text-[#0066FF] tracking-widest uppercase">
            <Clock className="w-4 h-4 text-[#E30613]" />
            <span>// 3-DAY FESTIVAL TIMELINE</span>
          </div>
          <h2 className="font-bebas text-5xl sm:text-7xl tracking-wide uppercase bg-gradient-to-r from-white via-neutral-200 to-[#E30613] bg-clip-text text-transparent">
            THREE DAYS. INFINITE MOMENTS.
          </h2>
        </div>

        {/* Day Selector Tabs */}
        <div className="flex items-center justify-center gap-4">
          {[
            { id: 'DAY01', label: 'DAY 01 // NOV 15' },
            { id: 'DAY02', label: 'DAY 02 // NOV 16' },
            { id: 'DAY03', label: 'DAY 03 // NOV 17' },
          ].map((day) => (
            <button
              key={day.id}
              onClick={() => {
                audioEngine.playClickSound();
                setActiveDay(day.id as 'DAY01' | 'DAY02' | 'DAY03');
              }}
              className={`px-6 py-3 rounded-xl font-orbitron font-bold text-xs uppercase tracking-wider transition-all border ${
                activeDay === day.id
                  ? 'bg-gradient-to-r from-[#E30613] to-[#0066FF] border-white text-white shadow-[0_0_25px_rgba(227,6,19,0.6)] scale-105'
                  : 'bg-black/40 border-white/10 text-neutral-400 hover:text-white hover:border-white/30'
              }`}
            >
              {day.label}
            </button>
          ))}
        </div>

        {/* Vertical Timeline */}
        <div className="relative pt-8 space-y-8 before:absolute before:left-4 sm:before:left-1/2 before:top-12 before:bottom-0 before:w-[2px] before:bg-gradient-to-b before:from-[#E30613] before:via-white before:to-[#0066FF]">
          {items.map((item, idx) => {
            const Icon = item.icon;
            const isEven = idx % 2 === 0;

            return (
              <div
                key={idx}
                onClick={() => audioEngine.playClickSound()}
                className={`relative flex flex-col sm:flex-row items-start ${
                  isEven ? 'sm:flex-row-reverse text-left sm:text-right' : 'text-left'
                } group cursor-pointer`}
              >
                {/* Timeline Center Node Dot */}
                <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-[#0A0A0A] border-2 border-[#E30613] shadow-[0_0_15px_#E30613] z-20 flex items-center justify-center group-hover:scale-125 group-hover:bg-[#E30613] transition-all">
                  <span className="w-2 h-2 rounded-full bg-white animate-ping" />
                </div>

                {/* Content Box */}
                <div className="ml-12 sm:ml-0 sm:w-1/2 px-4 sm:px-8 space-y-2">
                  <div className="glass-panel p-6 rounded-2xl border border-white/15 hover:border-[#E30613] transition-all duration-300 shadow-xl space-y-2">
                    <div className="flex items-center gap-2 font-mono text-xs text-[#0066FF] font-bold">
                      <Icon className="w-4 h-4 text-[#E30613]" />
                      <span>{item.time}</span>
                    </div>

                    <h3 className="font-orbitron font-extrabold text-lg sm:text-xl text-white tracking-wide uppercase group-hover:text-[#E30613] transition-colors">
                      {item.title}
                    </h3>

                    <div className="flex items-center gap-2 font-mono text-xs text-neutral-400">
                      <MapPin className="w-3.5 h-3.5 text-neutral-500" />
                      <span>{item.location}</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
