"use client";

import Link from "next/link";
import { Music, Info, Mail, FileText, User, Menu, X, LayoutDashboard } from "lucide-react";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useSession, signIn, signOut } from "next-auth/react";

export default function Navbar() {
  const { data: session } = useSession();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isAdmin = session?.user?.email === "warrenprobeats@gmail.com" || session?.user?.email === "matrxtechnologies@gmail.com";

  return (
    <nav className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? "bg-[#0c0b1e]/90 backdrop-blur-md border-b border-[#6c63ff]/20 py-3" : "bg-transparent py-5"}`}>
      <div className="container mx-auto px-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 bg-gradient-to-br from-[#6c63ff] to-[#ff6b6b] rounded-lg flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
            <Music className="text-white w-6 h-6" />
          </div>
          <span className="text-xl font-bold font-display tracking-tight bg-gradient-to-r from-[#6c63ff] to-[#ff6b6b] bg-clip-text text-transparent">
            Warren Pro
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-1">
          <NavLink href="/" icon={<Music size={18} />} label="Browse" />
          <NavLink href="/about" icon={<Info size={18} />} label="About" />
          <NavLink href="/contact" icon={<Mail size={18} />} label="Contact" />
          <NavLink href="/licensing" icon={<FileText size={18} />} label="Licensing" />
          
          {isAdmin && (
             <Link href="/admin" className="flex items-center gap-2 px-4 py-2 text-sm font-bold text-[#6c63ff] hover:bg-[#6c63ff]/10 rounded-lg transition-all ml-2 border border-[#6c63ff]/30">
              <LayoutDashboard size={18} />
              Admin
            </Link>
          )}

          <div className="ml-4 h-6 w-[1px] bg-white/10" />
          
          <div className="ml-4 flex items-center gap-4">
            {session ? (
              <div className="flex items-center gap-3">
                <img src={session.user?.image || ""} alt={session.user?.name || ""} className="w-8 h-8 rounded-lg border-2 border-[#6c63ff]/50" />
                <button onClick={() => signOut()} className="text-sm font-medium text-white/70 hover:text-white transition-colors">Sign Out</button>
              </div>
            ) : (
              <button 
                onClick={() => signIn("google")}
                className="bg-gradient-to-r from-[#6c63ff] to-[#4a44c6] text-white px-5 py-2 rounded-lg font-semibold text-sm shadow-lg shadow-[#6c63ff]/30 hover:translate-y-[-2px] transition-all flex items-center gap-2"
              >
                <User size={16} />
                Sign In
              </button>
            )}
          </div>
        </div>

        {/* Mobile Toggle */}
        <button className="lg:hidden p-2 text-white/70 hover:text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="lg:hidden absolute top-full left-0 w-full bg-[#0c0b1e] border-b border-[#6c63ff]/20 p-4 space-y-2 shadow-2xl backdrop-blur-xl"
          >
            <MobileNavLink href="/" icon={<Music size={20} />} label="Browse" onClick={() => setIsMenuOpen(false)} />
            <MobileNavLink href="/about" icon={<Info size={20} />} label="About" onClick={() => setIsMenuOpen(false)} />
            <MobileNavLink href="/contact" icon={<Mail size={20} />} label="Contact" onClick={() => setIsMenuOpen(false)} />
            <MobileNavLink href="/licensing" icon={<FileText size={20} />} label="Licensing" onClick={() => setIsMenuOpen(false)} />
            
            <div className="pt-4 border-t border-white/5">
              {session ? (
                <div className="flex items-center justify-between p-2">
                  <div className="flex items-center gap-3">
                    <img src={session.user?.image || ""} alt="User" className="w-10 h-10 rounded-lg border-2 border-[#6c63ff]/50" />
                    <span className="font-medium">{session.user?.name}</span>
                  </div>
                  <button onClick={() => signOut()} className="text-white/60 text-sm">Sign Out</button>
                </div>
              ) : (
                <button 
                  onClick={() => signIn("google")}
                  className="w-full bg-gradient-to-r from-[#6c63ff] to-[#4a44c6] text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2"
                >
                  <User size={18} />
                  Sign In
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

function NavLink({ href, icon, label }: { href: string; icon: React.ReactNode; label: string }) {
  return (
    <Link href={href} className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white/70 hover:text-white hover:bg-white/5 rounded-lg transition-all">
      <span className="opacity-70">{icon}</span>
      {label}
    </Link>
  );
}

function MobileNavLink({ href, icon, label, onClick }: { href: string; icon: React.ReactNode; label: string; onClick: () => void }) {
  return (
    <Link href={href} onClick={onClick} className="flex items-center gap-3 p-3 text-white/80 hover:text-white hover:bg-white/5 rounded-xl transition-all">
      {icon}
      <span className="text-lg font-medium">{label}</span>
    </Link>
  );
}
