import React from "react";
import { CheckCircle, MapPin, Users, Music, Zap, Clock } from "lucide-react";
import { motion } from "motion/react";

export default function About() {
  return (
    <div className="space-y-24 pb-20 mt-12">
      {/* Intro */}
      <section className="grid lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-8">
          <div className="space-y-4">
            <h1 className="text-5xl font-bold font-display">About WarrenPro Beats</h1>
            <p className="text-xl text-[#6c63ff] font-semibold">Premium beats marketplace for artists and producers worldwide.</p>
          </div>
          
          <p className="text-white/60 leading-relaxed text-lg">
            WarrenPro Beats is a premium online marketplace built for artists, producers, and content creators looking for high-quality instrumentals. We connect talented producers with musicians worldwide through secure licensing and instant digital delivery.
          </p>

          <div className="grid sm:grid-cols-2 gap-6">
            <FeatureItem label="1,200+ Beats Available" />
            <FeatureItem label="Instant Digital Delivery" />
            <FeatureItem label="Secure Payment Processing" />
            <FeatureItem label="Affordable Licensing" />
          </div>
        </div>

        <div className="bg-white/5 border border-white/10 p-8 rounded-3xl space-y-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#ff6b6b]/10 blur-3xl" />
          <h2 className="text-2xl font-bold">Our Mission</h2>
          <p className="text-white/60 text-lg italic">
            "To empower independent artists by giving them access to professional studio-quality beats at affordable prices."
          </p>
          <div className="pt-8 border-t border-white/5 space-y-6">
            <h3 className="font-bold uppercase tracking-widest text-xs text-white/40 text-left">Genres We Offer</h3>
            <div className="flex flex-wrap gap-2 text-left">
              <GenreBadge label="Afrobeats" color="#6c63ff" />
              <GenreBadge label="Trap" color="#4a44c6" />
              <GenreBadge label="Hip Hop" color="#00d09c" />
              <GenreBadge label="R&B" color="#ff6b6b" />
              <GenreBadge label="Drill" color="#f59e0b" />
            </div>
          </div>
        </div>
      </section>

      {/* The Studio */}
      <section className="space-y-12">
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00d09c]/10 border border-[#00d09c]/30 text-[#00d09c] text-xs font-bold uppercase tracking-wider">
            <span className="w-2 h-2 rounded-full bg-[#00d09c] animate-pulse" />
            The Studio
          </div>
          <h2 className="text-4xl font-bold font-display">Where the Magic <span className="text-[#00d09c]">Happens</span></h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative group">
            <div className="absolute -inset-4 bg-gradient-to-r from-[#00d09c]/20 to-[#6c63ff]/20 blur-2xl group-hover:blur-3xl transition-all" />
            <div className="relative aspect-[16/10] bg-white/5 rounded-3xl overflow-hidden border-2 border-[#00d09c]/30">
              <img 
                src="https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&q=80&w=1200" 
                alt="Warren Pro Studio" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute bottom-4 left-4 bg-black/80 backdrop-blur-md border border-white/10 px-4 py-1.5 rounded-full text-xs font-bold flex items-center gap-2">
                <MapPin size={12} className="text-[#00d09c]" />
                Kampala, Uganda
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <p className="text-white/60 leading-relaxed">
              Every beat you hear on WarrenPro was crafted right here — a fully treated, acoustically designed studio in the heart of Kampala. From the custom wood-panel walls to the professional monitor setup, every detail is built for one purpose: <strong className="text-white">sound.</strong>
            </p>

            <div className="grid grid-cols-2 gap-4">
              <StudioStat icon={<Zap />} label="Studio Monitors" sub="Professional grade" />
              <StudioStat icon={<Music />} label="MIDI Controllers" sub="Full 88-key setup" />
              <StudioStat icon={<Users />} label="Treatment" sub="Custom wood panels" />
              <StudioStat icon={<Clock />} label="24/7" sub="Always creating" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function FeatureItem({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-3">
      <CheckCircle size={18} className="text-[#00d09c]" />
      <span className="font-medium text-left">{label}</span>
    </div>
  );
}

function GenreBadge({ label, color }: { label: string; color: string }) {
  return (
    <span className="px-4 py-2 rounded-xl text-sm font-bold text-white border border-white/10" style={{ backgroundColor: `${color}15`, borderColor: `${color}30`, color: color }}>
      {label}
    </span>
  );
}

function StudioStat({ icon, label, sub }: { icon: React.ReactNode; label: string; sub: string }) {
  return (
    <div className="p-4 bg-white/5 border border-white/5 rounded-2xl flex flex-col gap-2 hover:bg-white/10 transition-colors cursor-default text-left">
      <div className="text-[#6c63ff]">{icon}</div>
      <div>
        <div className="text-sm font-bold">{label}</div>
        <div className="text-[10px] text-white/40 uppercase tracking-widest">{sub}</div>
      </div>
    </div>
  );
}
