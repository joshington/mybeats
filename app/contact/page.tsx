import React from "react";
import { Mail, Phone, MapPin, Send, MessageCircle } from "lucide-react";

export default function Contact() {
  return (
    <div className="max-w-4xl mx-auto space-y-16 pb-20 mt-12">
      <div className="text-center space-y-4">
        <h1 className="text-5xl font-bold font-display">Contact Us</h1>
        <p className="text-white/40 text-lg">Have questions about licensing, custom beats, or collaborations? We'd love to hear from you.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-12">
        <div className="space-y-8">
          <ContactInfo 
            icon={<Mail className="text-[#6c63ff]" />} 
            label="Email" 
            value="warrenprobeats@gmail.com" 
          />
          <ContactInfo 
            icon={<Phone className="text-[#00d09c]" />} 
            label="WhatsApp" 
            value="+256 786 033 708" 
          />
          <ContactInfo 
            icon={<MapPin className="text-[#ff6b6b]" />} 
            label="Location" 
            value="Kampala, Uganda" 
          />
          
          <div className="p-6 bg-white/5 rounded-2xl border border-white/5 space-y-4 text-left">
            <h3 className="font-bold flex items-center gap-2">
              <MessageCircle className="text-[#6c63ff]" />
              Instant Support
            </h3>
            <p className="text-sm text-white/60">We typically respond within an hour during studio time.</p>
            <a 
              href="https://wa.me/256786033708" 
              className="inline-block bg-[#25D366] text-white px-6 py-2 rounded-lg font-bold text-sm shadow-xl shadow-[#25D366]/20 transition-transform hover:-translate-y-1"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>

        <form className="bg-white/5 border border-white/10 rounded-3xl p-8 space-y-6 text-left">
          <div className="space-y-2">
            <label className="text-xs font-bold text-white/50 uppercase tracking-widest">Full Name</label>
            <input 
              type="text" 
              placeholder="Enter your name"
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 focus:border-[#6c63ff]/50 outline-none transition-all"
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-white/50 uppercase tracking-widest">Email Address</label>
            <input 
              type="email" 
              placeholder="you@example.com"
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 focus:border-[#6c63ff]/50 outline-none transition-all"
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-white/50 uppercase tracking-widest">Message</label>
            <textarea 
              rows={5}
              placeholder="What can we help you with?"
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 focus:border-[#6c63ff]/50 outline-none transition-all"
            />
          </div>
          <button className="w-full bg-gradient-to-r from-[#6c63ff] to-[#4a44c6] text-white py-4 rounded-xl font-black text-lg flex items-center justify-center gap-3 shadow-xl shadow-[#6c63ff]/20 hover:-translate-y-1 transition-all">
            <Send size={20} />
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
}

function ContactInfo({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-center gap-6 group text-left">
      <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center group-hover:bg-[#6c63ff]/10 transition-colors">
        {icon}
      </div>
      <div>
        <div className="text-[10px] text-white/40 uppercase tracking-widest mb-1">{label}</div>
        <div className="text-lg font-bold">{value}</div>
      </div>
    </div>
  );
}
