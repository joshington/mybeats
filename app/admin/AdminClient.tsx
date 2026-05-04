"use client";

import React, { useState } from "react";
import { LayoutDashboard, Plus, Music, Trash2, Upload, DollarSign, Activity } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import axios from "axios";
import { useRouter } from "next/navigation";

export default function AdminClient({ initialBeats }: { initialBeats: any[] }) {
  const [beats, setBeats] = useState(initialBeats);
  const [showAddModal, setShowAddModal] = useState(false);
  const router = useRouter();

  // Form State
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [bpm, setBpm] = useState("");
  const [key, setKey] = useState("");
  const [genre, setGenre] = useState("Afrobeat");
  const [audioUrl, setAudioUrl] = useState("");
  const [coverUrl, setCoverUrl] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await axios.post("/api/beats", {
        title, price: parseFloat(price), bpm: parseInt(bpm), key, genre, audioFile: audioUrl, coverImage: coverUrl
      });
      setShowAddModal(false);
      router.refresh();
      // In a real app we'd re-fetch or use SWR/React Query
      window.location.reload();
    } catch (err) {
      console.error(err);
      alert("Failed to add beat");
    } finally {
      setLoading(false);
    }
  };

  const deleteBeat = async (id: string) => {
    if (!confirm("Are you sure?")) return;
    try {
      await axios.delete(`/api/beats?id=${id}`);
      setBeats(beats.filter(b => b._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-8 pb-20 mt-8 text-left">
      <div className="flex justify-between items-center bg-[#1a1a2e] p-8 rounded-3xl border border-white/5">
        <div className="space-y-1">
          <h1 className="text-4xl font-bold flex items-center gap-3 font-display">
            <LayoutDashboard className="text-[#6c63ff]" />
            Producer Dashboard
          </h1>
          <p className="text-white/40 text-sm">Manage your catalog, uploads, and pricing.</p>
        </div>
        <button 
          onClick={() => setShowAddModal(true)}
          className="bg-[#6c63ff] hover:bg-[#5a52e6] text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 transition-all shadow-xl shadow-[#6c63ff]/20"
        >
          <Plus size={20} />
          Add Beat
        </button>
      </div>

      <div className="grid lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 space-y-6">
          <div className="flex items-center gap-2 text-white/50 mb-4">
            <Music size={18} />
            <h2 className="font-bold text-lg text-white">Your Beats ({beats.length})</h2>
          </div>
          
          <div className="space-y-4">
            {beats.map((beat) => (
              <div key={beat._id} className="bg-white/5 border border-white/5 hover:border-white/10 rounded-2xl p-4 flex items-center justify-between group transition-all">
                <div className="flex items-center gap-4">
                  <img src={beat.coverImage} className="w-16 h-16 rounded-xl object-cover" />
                  <div>
                    <h3 className="font-bold">{beat.title}</h3>
                    <div className="flex items-center gap-3 text-xs text-white/40">
                      <span>{beat.genre}</span>
                      <span>•</span>
                      <span>{beat.bpm} BPM</span>
                      <span>•</span>
                      <span>{beat.key}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-right">
                    <div className="font-black text-[#00d09c]">${beat.price}</div>
                    <div className="text-[10px] text-white/40 uppercase tracking-widest">{beat.status}</div>
                  </div>
                  <button 
                    onClick={() => deleteBeat(beat._id)}
                    className="p-3 text-white/20 hover:text-red-500 transition-colors"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-4 space-y-8">
          <div className="bg-[#6c63ff]/10 border border-[#6c63ff]/20 rounded-3xl p-6">
             <h3 className="font-bold mb-6 flex items-center gap-2">
              <Activity className="text-[#6c63ff]" />
              Quick Stats
            </h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-white/40 text-sm">Total Beats</span>
                <span className="font-bold">{beats.length}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-white/40 text-sm">Total Earnings</span>
                <span className="font-bold text-[#00d09c]">$0.00</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {showAddModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-[#1a1a2e] border border-white/10 rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl relative p-8"
            >
              <form onSubmit={handleSubmit} className="space-y-8">
                <div>
                  <h2 className="text-2xl font-bold flex items-center gap-3">
                    <Upload className="text-[#6c63ff]" />
                    Add Beat Metadata
                  </h2>
                  <p className="text-white/40 text-sm mt-1">Populate your catalog with new instrumentals.</p>
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-white/50 uppercase">Title</label>
                    <input required value={title} onChange={e => setTitle(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-[#6c63ff]/50 outline-none" placeholder="Summer Breeze" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-white/50 uppercase">Price (USD)</label>
                    <input required type="number" value={price} onChange={e => setPrice(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-[#6c63ff]/50 outline-none" placeholder="29.99" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-white/50 uppercase">BPM</label>
                    <input required type="number" value={bpm} onChange={e => setBpm(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-[#6c63ff]/50 outline-none" placeholder="105" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-white/50 uppercase">Key</label>
                    <input required value={key} onChange={e => setKey(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-[#6c63ff]/50 outline-none" placeholder="C#m" />
                  </div>
                </div>

                <div className="space-y-2">
                   <label className="text-xs font-bold text-white/50 uppercase">Audio File URL (External)</label>
                   <input required value={audioUrl} onChange={e => setAudioUrl(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-[#6c63ff]/50 outline-none" placeholder="https://storage.com/beat.mp3" />
                </div>

                <div className="space-y-2">
                   <label className="text-xs font-bold text-white/50 uppercase">Cover Image URL (External)</label>
                   <input required value={coverUrl} onChange={e => setCoverUrl(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-[#6c63ff]/50 outline-none" placeholder="https://storage.com/cover.jpg" />
                </div>

                <div className="flex gap-4">
                  <button type="button" onClick={() => setShowAddModal(false)} className="flex-1 bg-white/5 text-white py-4 rounded-xl font-bold">Cancel</button>
                  <button type="submit" disabled={loading} className="flex-1 bg-[#6c63ff] text-white py-4 rounded-xl font-bold disabled:opacity-50">
                    {loading ? "Saving..." : "Save Beat"}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
