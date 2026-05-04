"use client";

import Link from "next/link";
import { Play, ShoppingCart, ArrowLeft, Clock, Music, Tag, User, Star } from "lucide-react";
import { motion } from "motion/react";

export default function BeatDetailClient({ beat }: { beat: any }) {
  return (
    <div className="space-y-12 pb-20 mt-8">
      <Link href="/" className="inline-flex items-center gap-2 text-white/60 hover:text-white transition-colors">
        <ArrowLeft size={18} />
        Back to Browse
      </Link>

      <div className="grid lg:grid-cols-12 gap-12">
        {/* Left: Artwork & Quick Actions */}
        <div className="lg:col-span-5 space-y-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="aspect-square bg-white/5 rounded-3xl overflow-hidden border border-white/10 shadow-2xl relative group"
          >
            <img src={beat.coverImage} alt={beat.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
               <button className="w-20 h-20 bg-[#6c63ff] rounded-full flex items-center justify-center shadow-2xl scale-90 group-hover:scale-100 transition-all">
                <Play fill="white" size={32} className="ml-1" />
              </button>
            </div>
          </motion.div>

          <div className="flex gap-4">
            <Link 
              href={`/checkout/${beat._id}`}
              className="flex-1 bg-gradient-to-r from-[#6c63ff] to-[#4a44c6] text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 shadow-xl shadow-[#6c63ff]/20 hover:-translate-y-1 transition-all"
            >
              <ShoppingCart size={20} />
              Buy Full License
            </Link>
          </div>
        </div>

        {/* Right: Info & Specs */}
        <div className="lg:col-span-7 space-y-10">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="bg-[#6c63ff]/20 text-[#6c63ff] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest">{beat.genre}</span>
              <div className="flex items-center gap-1 text-yellow-500">
                <Star size={14} fill="currentColor" />
                <span className="text-sm font-bold">4.9 (247 reviews)</span>
              </div>
            </div>
            <h1 className="text-4xl lg:text-6xl font-bold tracking-tight font-display">{beat.title}</h1>
            <div className="flex items-center gap-4 text-white/50">
              <div className="flex items-center gap-1.5">
                <User size={16} />
                <span>{beat.producer}</span>
              </div>
              <div className="w-1 h-1 bg-white/20 rounded-full" />
              <div className="flex items-center gap-1.5">
                <Clock size={16} />
                <span>{beat.duration || "3:30"}</span>
              </div>
            </div>
          </div>

          <div className="p-6 bg-white/5 border border-white/10 rounded-2xl">
            <h3 className="font-bold mb-4 flex items-center gap-2">
              <Tag size={18} className="text-[#6c63ff]" />
              Track Specifications
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <SpecItem label="BPM" value={beat.bpm} />
              <SpecItem label="Key" value={beat.key} />
              <SpecItem label="Format" value="WAV / MP3" />
              <SpecItem label="Mixed" value="Yes" />
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-xl font-bold flex items-center gap-2">
              <Music size={20} className="text-[#ff6b6b]" />
              About This Production
            </h3>
            <p className="text-white/60 leading-relaxed">
              {beat.description || "Premium collection of professionally produced beats. Each track is mixed and mastered to industry standards, ready for your next hit."}
            </p>
            <ul className="grid sm:grid-cols-2 gap-4">
              <LicensePerk label="Industry Standard Mixing" />
              <LicensePerk label="Royalty Free Use" />
              <LicensePerk label="Untagged Audio" />
              <LicensePerk label="Trackout Stems Available" />
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

function SpecItem({ label, value }: { label: string; value: string | number }) {
  return (
    <div>
      <div className="text-[10px] text-white/40 uppercase tracking-widest mb-1">{label}</div>
      <div className="text-lg font-bold">{value}</div>
    </div>
  );
}

function LicensePerk({ label }: { label: string }) {
  return (
    <li className="flex items-center gap-2 text-sm text-white/80">
      <div className="w-5 h-5 rounded-full bg-[#00d09c]/10 flex items-center justify-center text-[#00d09c]">
        <Star size={10} fill="currentColor" />
      </div>
      {label}
    </li>
  );
}
