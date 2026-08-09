import React, { useState } from 'react';
import { Send, Sparkles, CheckCircle2 } from 'lucide-react';
import { audioEngine } from '../utils/audioEngine';

export const NewsletterSection: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    audioEngine.playClickSound();
    setSubscribed(true);
  };

  return (
    <section className="relative bg-[#0A0A0A] text-white py-24 px-6 border-t border-white/10 overflow-hidden text-center">
      {/* Laser Array Lines Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(227,6,19,0.2)_0%,_transparent_75%)] pointer-events-none" />
      <div className="absolute top-1/2 left-0 right-0 h-[2px] bg-gradient-to-r from-[#E30613] via-white to-[#0066FF] opacity-50 shadow-[0_0_20px_#E30613]" />

      <div className="max-w-4xl mx-auto space-y-8 relative z-10">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/15 bg-white/5 font-mono text-xs text-[#0066FF] tracking-widest uppercase">
          <Sparkles className="w-4 h-4 text-[#E30613]" />
          <span>// STAY IN THE HIGH-VELOCITY LOOP</span>
        </div>

        <h2 className="font-bebas text-6xl sm:text-8xl tracking-wide uppercase bg-gradient-to-r from-[#E30613] via-white to-[#0066FF] bg-clip-text text-transparent">
          JOIN THE MOVEMENT
        </h2>

        <p className="font-inter text-neutral-300 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
          Get exclusive VIP updates, early ticket access, secret headliner announcements, and behind-the-scenes supercar footage delivered to your inbox.
        </p>

        {subscribed ? (
          <div className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-[#E30613]/20 border border-[#E30613] text-white font-mono text-xs font-bold uppercase tracking-widest shadow-[0_0_30px_rgba(227,6,19,0.5)]">
            <CheckCircle2 className="w-5 h-5 text-green-400" />
            <span>YOU ARE REGISTERED FOR FOSS 2025 INSIDER ACCESS</span>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row items-center gap-3 max-w-lg mx-auto">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              className="w-full px-6 py-4 rounded-xl bg-black/70 border border-white/20 text-white font-mono text-xs focus:outline-none focus:border-[#E30613] transition-colors backdrop-blur-md"
            />
            <button
              type="submit"
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-[#E30613] text-white font-orbitron font-bold text-xs uppercase tracking-wider shadow-[0_0_25px_#E30613] hover:scale-105 transition-all flex items-center justify-center gap-2 whitespace-nowrap"
            >
              <span>SUBSCRIBE</span>
              <Send className="w-4 h-4" />
            </button>
          </form>
        )}

        <p className="font-mono text-[10px] text-neutral-500 uppercase tracking-widest">
          NO SPAM. UNSUBSCRIBE ANYTIME. ZERO DELAY.
        </p>
      </div>
    </section>
  );
};
