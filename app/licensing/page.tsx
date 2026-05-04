import { ShieldCheck, Check, X, ArrowRight, Star, Infinity, Crown, Music } from "lucide-react";
import Link from "next/link";

export default function Licensing() {
  return (
    <div className="space-y-20 pb-20 mt-12">
      <div className="text-center max-w-2xl mx-auto space-y-6">
        <div className="w-16 h-16 bg-[#6c63ff]/10 rounded-full flex items-center justify-center mx-auto text-[#6c63ff]">
          <ShieldCheck size={32} />
        </div>
        <h1 className="text-5xl font-bold font-display">Licensing Info</h1>
        <p className="text-white/60 text-lg leading-relaxed">
          Every beat purchase comes with a signed license agreement. Pick the tier that matches your project — from your first drop to a major release.
        </p>
      </div>

      <div className="grid lg:grid-cols-4 gap-6">
        <LicenseCard 
          icon={<Music />} 
          tier="Basic" 
          price="Beat Price" 
          desc="Perfect for SoundCloud, YouTube and non-profit projects."
          features={["MP3 file (untagged)", "50,000 streams", "10,000 sales", "1 music video"]}
          nos={["No WAV file", "No radio airplay"]}
          theme="white"
        />
        <LicenseCard 
          icon={<Star />} 
          tier="Premium" 
          price="Beat + $20" 
          desc="Best for Spotify, Apple Music and music videos."
          features={["WAV + MP3 (untagged)", "200,000 streams", "25,000 sales", "Unlimited videos", "Radio airplay"]}
          nos={["No stems"]}
          theme="6c63ff"
          popular
        />
        <LicenseCard 
          icon={<Infinity />} 
          tier="Unlimited" 
          price="Beat + $50" 
          desc="For serious artists with no caps on streams or sales."
          features={["WAV + MP3 + Stems", "Unlimited streams", "Unlimited sales", "TV & Film sync", "Paid live shows"]}
          nos={[]}
          theme="ff6b6b"
        />
        <LicenseCard 
          icon={<Crown />} 
          tier="Exclusive" 
          price="Negotiated" 
          desc="Full ownership. Beat is removed from the store permanently."
          features={["Full Ownership", "Beat taken off market", "No caps ever", "Custom contract"]}
          nos={[]}
          theme="f59e0b"
          contact
        />
      </div>

      <div className="bg-white/5 border border-white/10 rounded-3xl p-8 lg:p-12 space-y-8 text-left">
        <h2 className="text-2xl font-bold font-display">Frequently Asked Questions</h2>
        <div className="grid md:grid-cols-2 gap-x-12 gap-y-8">
          <FaqItem 
            q="What is a non-exclusive lease?" 
            a="A non-exclusive lease gives you the right to record and release a song using that beat. Warren Pro keeps the copyright and can still lease it to others." 
          />
          <FaqItem 
            q="Can I upgrade my license?" 
            a="Yes. You only pay the difference. Contact us to arrange an upgrade if you've reached your stream or sales cap." 
          />
          <FaqItem 
            q="What are stems/trackouts?" 
            a="Stems are individual instrument tracks (drums, bass, melody, etc.) as separate WAV files, giving your engineer full mixing control." 
          />
          <FaqItem 
            q="How do I credit the producer?" 
            a="All tiers require credit. Use the format: Song Name (Prod. by Warren Pro) in metadata and descriptions." 
          />
        </div>
      </div>
    </div>
  );
}

function LicenseCard({ icon, tier, price, desc, features, nos, theme, popular, contact }: any) {
  return (
    <div className={`relative flex flex-col bg-white/5 border rounded-3xl p-6 transition-all hover:-translate-y-2 ${popular ? "border-[#6c63ff] shadow-[0_0_30px_rgba(108,99,255,0.15)]" : "border-white/5"}`}>
      {popular && <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#6c63ff] text-white text-[10px] font-bold px-4 py-1 rounded-full uppercase tracking-widest">Most Popular</div>}
      
      <div className="space-y-6 flex-1 text-left">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center bg-white/5" style={{ color: theme === 'white' ? undefined : theme }}>
            {icon}
          </div>
          <div>
            <h3 className="font-bold text-lg">{tier}</h3>
            <div className="text-sm font-bold opacity-80" style={{ color: theme === 'white' ? undefined : theme }}>{price}</div>
          </div>
        </div>
        
        <p className="text-xs text-white/40 leading-relaxed">{desc}</p>
        
        <div className="space-y-3 pt-4">
          {features.map((f: string) => (
            <div key={f} className="flex items-start gap-2 text-xs">
              <Check size={14} className="text-[#00d09c] mt-0.5 flex-shrink-0" />
              <span className="text-white/70">{f}</span>
            </div>
          ))}
          {nos.map((f: string) => (
            <div key={f} className="flex items-start gap-2 text-xs">
              <X size={14} className="text-red-500/50 mt-0.5 flex-shrink-0" />
              <span className="text-white/30">{f}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="pt-8">
        <Link 
          href={contact ? "/contact" : "/"} 
          className={`w-full py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all ${popular ? "bg-[#6c63ff] text-white shadow-lg" : "bg-white/5 text-white/60 hover:bg-white/10"}`}
        >
          {contact ? "Contact Us" : "Browse Beats"}
          {!contact && <ArrowRight size={14} />}
        </Link>
      </div>
    </div>
  );
}

function FaqItem({ q, a }: { q: string; a: string }) {
  return (
    <div className="space-y-2">
      <h4 className="font-bold text-lg text-white/90">{q}</h4>
      <p className="text-sm text-white/50 leading-relaxed">{a}</p>
    </div>
  )
}
