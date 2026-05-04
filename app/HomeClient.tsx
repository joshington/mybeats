"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Play, ShoppingCart, Heart, Search } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

interface Beat {
  _id: string;
  title: string;
  coverImage: string;
  price: number;
  bpm: number;
  key: string;
  genre: string;
  status: string;
}

export default function HomeClient({ initialBeats }: { initialBeats: Beat[] }) {
  const [beats, setBeats] = useState<Beat[]>(initialBeats);
  const [search, setSearch] = useState("");
  const [activeGenre, setActiveGenre] = useState("All");

  const genres = ["All", "Afrobeat", "Trap", "Hip Hop", "R&B", "Pop", "Drill"];
  
  const filteredBeats = beats.filter(beat => {
    const matchesSearch = beat.title.toLowerCase().includes(search.toLowerCase());
    const matchesGenre = activeGenre === "All" || beat.genre === activeGenre;
    return matchesSearch && matchesGenre;
  });

  return (
    <div className="space-y-16 pb-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#1a1a2e] to-[#0c0b1e] border border-white/5 py-20 px-8 lg:px-16">
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-20 pointer-events-none">
          <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-[#6c63ff] blur-[150px] rounded-full" />
          <div className="absolute bottom-[-10%] right-[10%] w-[300px] h-[300px] bg-[#ff6b6b] blur-[100px] rounded-full" />
        </div>

        <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }} 
            animate={{ opacity: 1, x: 0 }}
            className="space-y-8"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#6c63ff]/10 border border-[#6c63ff]/30 text-[#6c63ff] text-xs font-bold tracking-wider uppercase">
              <span className="w-2 h-2 rounded-full bg-[#00d09c] animate-pulse" />
              Available for custom beats
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-bold leading-tight font-display">
              Discover Your <span className="bg-gradient-to-r from-[#6c63ff] to-[#ff6b6b] bg-clip-text text-transparent">Next Hit</span>
            </h1>
            
            <p className="text-white/60 text-lg max-w-lg leading-relaxed">
              Premium beats crafted by <strong className="text-white">Warren Pro</strong> — a top Ugandan producer blending Afrobeats, Trap, Hip Hop & more for artists worldwide.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <div className="bg-white/5 border border-white/10 p-4 rounded-2xl min-w-[100px] text-center">
                <div className="text-2xl font-bold text-white">{beats.length}+</div>
                <div className="text-xs text-white/40 uppercase tracking-wider">Beats</div>
              </div>
              <div className="bg-white/5 border border-white/10 p-4 rounded-2xl min-w-[100px] text-center">
                <div className="text-2xl font-bold text-white">24</div>
                <div className="text-xs text-white/40 uppercase tracking-wider">Genres</div>
              </div>
              <div className="bg-white/5 border border-white/10 p-4 rounded-2xl min-w-[100px] text-center">
                <div className="text-2xl font-bold text-white">Kampala</div>
                <div className="text-xs text-white/40 uppercase tracking-wider">Based</div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }} 
            animate={{ opacity: 1, scale: 1 }}
            className="relative"
          >
            <div className="relative aspect-square w-full max-w-md mx-auto">
              <div className="absolute inset-0 border-2 border-[#6c63ff]/30 rounded-full animate-[spin_20s_linear_infinite] border-dashed" />
              <img 
                src="https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&q=80&w=800" 
                alt="Producer" 
                className="absolute inset-[5%] w-[90%] h-[90%] object-cover rounded-full border-4 border-[#6c63ff]/50 shadow-2xl"
              />
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-[#0c0b1e]/90 backdrop-blur-md border border-[#6c63ff]/30 px-6 py-2 rounded-full text-sm font-semibold whitespace-nowrap shadow-xl">
                🎧 Producer & Beat Maker
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Beats Browser */}
      <section className="space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <h2 className="text-3xl font-bold flex items-center gap-3">
            <span className="text-[#ff6b6b]">🔥</span> Trending Beats
          </h2>
          
          <div className="flex flex-col sm:flex-row gap-4 items-center">
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" size={18} />
              <input 
                type="text" 
                placeholder="Search beats..." 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-10 py-3 text-sm focus:outline-none focus:border-[#6c63ff]/50 transition-all"
              />
            </div>
            
            <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0 w-full sm:w-auto invisible-scrollbar">
              {genres.map((g) => (
                <button 
                  key={g} 
                  onClick={() => setActiveGenre(g)}
                  className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${activeGenre === g ? "bg-[#6c63ff] text-white" : "bg-white/5 text-white/60 hover:bg-white/10"}`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredBeats.map((beat) => (
            <BeatCard key={beat._id.toString()} beat={beat} />
          ))}
        </div>
      </section>
    </div>
  );
}

function BeatCard({ beat }: { beat: Beat; key?: string }) {
  return (
    <motion.div 
      whileHover={{ y: -8 }}
      className="group relative bg-white/5 border border-white/5 rounded-2xl overflow-hidden shadow-lg hover:shadow-[#6c63ff]/10 hover:border-[#6c63ff]/30 transition-all"
    >
      <div className="relative aspect-square overflow-hidden">
        <img 
          src={beat.coverImage} 
          alt={beat.title} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
        />
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-4">
          <button className="w-16 h-16 bg-[#6c63ff] rounded-full flex items-center justify-center shadow-xl hover:scale-110 active:scale-95 transition-all">
            <Play fill="white" className="ml-1" />
          </button>
        </div>
        <div className="absolute top-3 left-3 flex gap-2">
          <span className="bg-[#6c63ff] text-white text-[10px] font-bold px-2 py-1 rounded-md uppercase tracking-wider">
            {beat.genre}
          </span>
        </div>
      </div>
      
      <div className="p-4 space-y-4">
        <div>
          <h3 className="font-bold text-lg truncate">{beat.title}</h3>
          <div className="flex items-center gap-3 text-xs text-white/40">
            <span>{beat.bpm} BPM</span>
            <div className="w-1 h-1 bg-white/20 rounded-full" />
            <span>Key: {beat.key}</span>
          </div>
        </div>
        
        <div className="flex items-center justify-between pt-2 border-t border-white/5">
          <div className="text-xl font-bold text-[#00d09c]">${beat.price}</div>
          <Link 
            href={`/checkout/${beat._id}`}
            className="flex items-center gap-2 bg-white/5 hover:bg-[#6c63ff] text-white px-4 py-2 rounded-lg text-sm font-semibold transition-all"
          >
            <ShoppingCart size={16} />
            Buy
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
