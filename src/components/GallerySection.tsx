import React, { useState } from 'react';
import { Camera, X, Maximize2 } from 'lucide-react';
import { audioEngine } from '../utils/audioEngine';

interface GalleryItem {
  id: string;
  category: 'CARS' | 'BIKES' | 'ARTISTS' | 'CROWD' | 'LIGHTS';
  title: string;
  image: string;
}

const GALLERY_ITEMS: GalleryItem[] = [
  { id: '1', category: 'CARS', title: 'HYPERCAR PARADE AT NIGHT', image: 'https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&w=1000&q=80' },
  { id: '2', category: 'ARTISTS', title: 'MARTIN GARRIX MAIN STAGE DROP', image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=1000&q=80' },
  { id: '3', category: 'CARS', title: 'LAMBORGHINI REVUELTO V12 REVS', image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1000&q=80' },
  { id: '4', category: 'LIGHTS', title: 'LASER ARRAY SYMPHONY', image: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=1000&q=80' },
  { id: '5', category: 'BIKES', title: 'DUCATI PANIGALE TRACK LAP', image: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1000&q=80' },
  { id: '6', category: 'CROWD', title: '10,000 ATTENDEES IN BASS ENERGY', image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=1000&q=80' },
  { id: '7', category: 'CARS', title: 'PORSCHE 911 GT3 RS WING', image: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=1000&q=80' },
  { id: '8', category: 'ARTISTS', title: 'CHARLOTTE DE WITTE TECHNO SET', image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1000&q=80' },
];

export const GallerySection: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<string>('ALL');
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);

  const filteredItems = activeFilter === 'ALL'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((item) => item.category === activeFilter);

  const handleOpenLightbox = (item: GalleryItem) => {
    audioEngine.playClickSound();
    setActiveItem(item);
  };

  return (
    <section id="gallery-section" className="relative bg-[#0A0A0A] text-white py-24 px-6 border-t border-white/10 overflow-hidden">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 border-b border-white/10 pb-8">
          <div>
            <div className="flex items-center gap-2 text-[#0066FF] font-mono text-xs tracking-widest uppercase font-bold mb-2">
              <Camera className="w-4 h-4 text-[#E30613]" />
              <span>// MOMENTS CAPTURED</span>
            </div>
            <h2 className="font-bebas text-5xl sm:text-7xl tracking-wide uppercase bg-gradient-to-r from-white via-neutral-200 to-[#E30613] bg-clip-text text-transparent">
              RELIVE THE ENERGY
            </h2>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap items-center gap-2 bg-white/5 border border-white/15 p-1.5 rounded-2xl backdrop-blur-md">
            {['ALL', 'CARS', 'BIKES', 'ARTISTS', 'CROWD', 'LIGHTS'].map((filter) => (
              <button
                key={filter}
                onClick={() => {
                  audioEngine.playClickSound();
                  setActiveFilter(filter);
                }}
                className={`px-4 py-2 rounded-xl font-mono text-xs uppercase tracking-wider transition-all ${
                  activeFilter === filter
                    ? 'bg-[#E30613] text-white font-bold shadow-[0_0_15px_rgba(227,6,19,0.5)]'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Masonry Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => handleOpenLightbox(item)}
              className="relative rounded-2xl overflow-hidden glass-panel border border-white/15 h-80 group cursor-pointer shadow-2xl"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-70 group-hover:opacity-90 transition-opacity" />

              {/* Category Tag & Title */}
              <div className="absolute inset-0 p-6 flex flex-col justify-between z-10">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-black/60 border border-white/20 font-mono text-[10px] text-[#0066FF] tracking-widest uppercase font-bold">
                    {item.category}
                  </span>
                  <div className="w-8 h-8 rounded-full bg-[#E30613]/80 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-[0_0_15px_#E30613]">
                    <Maximize2 className="w-4 h-4" />
                  </div>
                </div>

                <h3 className="font-orbitron font-extrabold text-lg text-white uppercase tracking-wide group-hover:text-[#E30613] transition-colors">
                  {item.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeItem && (
        <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-2xl flex items-center justify-center p-4 sm:p-8">
          <div className="relative max-w-5xl w-full glass-panel p-4 rounded-3xl border border-white/20 shadow-2xl overflow-hidden">
            <button
              onClick={() => setActiveItem(null)}
              className="absolute top-6 right-6 z-30 p-3 rounded-full bg-black/80 border border-white/20 text-white hover:text-[#E30613] focus:outline-none"
            >
              <X className="w-6 h-6" />
            </button>

            <img
              src={activeItem.image}
              alt={activeItem.title}
              className="w-full max-h-[70vh] object-contain rounded-2xl"
            />

            <div className="pt-6 flex items-center justify-between font-mono text-xs text-neutral-300">
              <span className="text-[#E30613] font-bold tracking-widest uppercase">
                {activeItem.category} // FOSS ARCHIVE
              </span>
              <span className="font-orbitron font-extrabold text-lg text-white">
                {activeItem.title}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
