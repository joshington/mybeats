import React, { ReactNode } from "react";
import Link from "next/link";
import { Music, Twitter, Instagram, Youtube, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#0c0b1e] border-t border-[#6c63ff]/10 pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-[#6c63ff] to-[#ff6b6b] rounded-lg flex items-center justify-center">
                <Music className="text-white w-6 h-6" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-[#6c63ff] to-[#ff6b6b] bg-clip-text text-transparent font-display">
                Warren Pro
              </span>
            </Link>
            <p className="text-white/60 text-sm leading-relaxed max-w-xs">
              Premium beats marketplace. Find the perfect sound for your next hit, produced by Kampala's finest.
            </p>
            <div className="flex items-center gap-4">
              <SocialIcon icon={<Twitter size={18} />} href="#" />
              <SocialIcon icon={<Instagram size={18} />} href="#" />
              <SocialIcon icon={<Youtube size={18} />} href="#" />
            </div>
          </div>

          <div>
            <h4 className="text-[#6c63ff] font-bold mb-6 text-sm uppercase tracking-widest">Explore</h4>
            <ul className="space-y-4">
              <li><FooterLink href="/" label="Latest Beats" /></li>
              <li><FooterLink href="/" label="Genre Packs" /></li>
              <li><FooterLink href="/" label="Exclusive Deals" /></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[#6c63ff] font-bold mb-6 text-sm uppercase tracking-widest">Legal</h4>
            <ul className="space-y-4">
              <li><FooterLink href="/licensing" label="Licensing Info" /></li>
              <li><FooterLink href="#" label="Terms of Service" /></li>
              <li><FooterLink href="#" label="Privacy Policy" /></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[#6c63ff] font-bold mb-6 text-sm uppercase tracking-widest">Newsletter</h4>
            <p className="text-white/60 text-sm mb-4">Get notified about new beats and exclusive deals.</p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Your email" 
                className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-sm w-full focus:outline-none focus:border-[#6c63ff]/50 transition-colors"
              />
              <button className="bg-[#6c63ff] p-2 rounded-lg hover:bg-[#5a52e6] transition-colors">
                <Mail size={18} />
              </button>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/40">
          <p>&copy; 2026 Warren Pro Beats. All rights reserved.</p>
          <p className="flex items-center gap-1">Made with <span className="text-[#ff6b6b]">❤</span> for producers worldwide</p>
        </div>
      </div>
    </footer>
  );
}

function SocialIcon({ icon, href }: { icon: React.ReactNode; href: string }) {
  return (
    <a href={href} className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-[#6c63ff] hover:text-white transition-all text-white/60">
      {icon}
    </a>
  );
}

function FooterLink({ href, label }: { href: string; label: string }) {
  return (
    <Link href={href} className="text-white/60 hover:text-[#6c63ff] transition-colors text-sm">
      {label}
    </Link>
  );
}
