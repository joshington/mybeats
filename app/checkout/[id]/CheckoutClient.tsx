"use client";

import { useState } from "react";
import { CreditCard, ShieldCheck, Check, Music, ShoppingBag } from "lucide-react";
import axios from "axios";
import { useSession, signIn } from "next-auth/react";

const LICENSES = [
  {
    id: "basic",
    name: "MP3 Basic Lease",
    priceAddon: 0,
    features: ["MP3 file (untagged)", "50,000 streams", "10,000 sales", "1 music video"],
    badge: "Basic",
  },
  {
    id: "premium",
    name: "WAV Premium Lease",
    priceAddon: 20,
    features: ["WAV + MP3 (untagged)", "200,000 streams", "25,000 sales", "Unlimited videos", "Radio (2 stations)"],
    badge: "Most Popular",
    popular: true,
  },
  {
    id: "unlimited",
    name: "Unlimited License",
    priceAddon: 50,
    features: ["WAV + MP3 + Stems", "Unlimited streams", "Unlimited sales", "TV & Radio airplay", "Paid live shows"],
    badge: "Full Access",
  },
];

export default function CheckoutClient({ beat }: { beat: any }) {
  const { data: session } = useSession();
  const [selectedLicense, setSelectedLicense] = useState(LICENSES[0]);
  const [paying, setPaying] = useState(false);

  const handleCheckout = async () => {
    if (!session) {
      signIn("google");
      return;
    }

    setPaying(true);
    try {
      const response = await axios.post("/api/payments/create", {
        name: session.user?.name,
        email: session.user?.email,
        userId: (session.user as any).id,
        amount: beat.price + selectedLicense.priceAddon,
        beatId: beat._id,
        licenseType: selectedLicense.id,
      });

      if (response.data.link) {
        window.location.href = response.data.link;
      }
    } catch (error) {
      console.error("Payment initiation failed", error);
      alert("Payment failed to start. Check configuration.");
    } finally {
      setPaying(false);
    }
  };

  const totalPrice = beat.price + selectedLicense.priceAddon;

  return (
    <div className="max-w-6xl mx-auto space-y-12 pb-20 mt-8">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold font-display">Secure Checkout</h1>
        <p className="text-white/40">Complete your acquisition of <span className="text-white font-bold">{beat.title}</span></p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* License Selection */}
        <div className="lg:col-span-2 space-y-6">
          <h2 className="text-xl font-bold flex items-center gap-2 mb-6">
            <ShieldCheck className="text-[#6c63ff]" />
            1. Select Your License Tier
          </h2>
          
          <div className="space-y-4">
            {LICENSES.map((lic) => (
              <button
                key={lic.id}
                onClick={() => setSelectedLicense(lic)}
                className={`w-full text-left p-6 rounded-2xl border-2 transition-all relative overflow-hidden group ${
                  selectedLicense.id === lic.id 
                    ? "bg-[#6c63ff]/10 border-[#6c63ff] shadow-[0_0_20px_rgba(108,99,255,0.2)]" 
                    : "bg-white/5 border-white/5 hover:border-white/20"
                }`}
              >
                <div className="flex justify-between items-start relative z-10">
                  <div className="space-y-1">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#6c63ff]">{lic.badge}</span>
                    <h3 className="font-bold text-lg">{lic.name}</h3>
                    <p className="text-xs text-white/40">Includes track usage for {lic.id} needs</p>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-black">${beat.price + lic.priceAddon}</div>
                    <div className="text-[10px] text-white/40">ONE-TIME PAYMENT</div>
                  </div>
                </div>

                <div className="mt-6 grid sm:grid-cols-2 gap-x-6 gap-y-2 relative z-10">
                  {lic.features.map(f => (
                    <div key={f} className="flex items-center gap-2 text-xs text-white/80">
                      <Check size={14} className="text-[#00d09c]" />
                      {f}
                    </div>
                  ))}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Summary & Payment */}
        <div className="space-y-8">
          <div className="bg-[#1a1a2e] border border-white/10 rounded-2xl p-8 sticky top-32 space-y-8 shadow-2xl">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <ShoppingBag className="text-[#ff6b6b]" />
              Order Summary
            </h2>

            <div className="space-y-4 divide-y divide-white/5">
              <div className="flex justify-between items-center pt-4">
                <div className="flex items-center gap-3">
                  <Music size={18} className="text-white/40" />
                  <div>
                    <div className="font-bold text-sm">{beat.title}</div>
                    <div className="text-[10px] text-white/40 uppercase">Base Price</div>
                  </div>
                </div>
                <div className="font-mono">${beat.price}</div>
              </div>

              <div className="flex justify-between items-center pt-4">
                <div>
                  <div className="font-bold text-sm">{selectedLicense.name}</div>
                  <div className="text-[10px] text-white/40 uppercase">License Add-on</div>
                </div>
                <div className="font-mono">+${selectedLicense.priceAddon}</div>
              </div>

              <div className="flex justify-between items-center pt-8">
                <div className="text-lg font-bold">Total Due</div>
                <div className="text-3xl font-black text-[#00d09c] animate-pulse">${totalPrice.toFixed(2)}</div>
              </div>
            </div>

            <button 
              onClick={handleCheckout}
              disabled={paying}
              className="w-full bg-gradient-to-r from-[#6c63ff] to-[#4a44c6] text-white py-5 rounded-xl font-black text-lg flex items-center justify-center gap-3 hover:-translate-y-1 transition-all shadow-xl shadow-[#6c63ff]/20 disabled:opacity-50 disabled:translate-y-0"
            >
              {paying ? "Processing..." : (
                <>
                  <CreditCard size={22} />
                  Checkout with Flutterwave
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
