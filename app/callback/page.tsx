"use client";

import { useSearchParams } from "next/navigation";
import { CheckCircle, XCircle, ArrowRight, Download, Mail } from "lucide-react";
import Link from "next/link";
import { motion } from "motion/react";
import { Suspense } from "react";

function CallbackContent() {
  const searchParams = useSearchParams();
  const status = searchParams.get("status");

  return (
    <div className="max-w-2xl mx-auto py-20 text-center">
      <motion.div 
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white/5 border border-white/10 rounded-3xl p-12 space-y-8"
      >
        {status === "success" ? (
          <>
            <div className="w-24 h-24 bg-[#00d09c]/20 text-[#00d09c] rounded-full flex items-center justify-center mx-auto">
              <CheckCircle size={48} />
            </div>
            <div className="space-y-4">
              <h1 className="text-4xl font-bold font-display">Payment Successful!</h1>
              <p className="text-white/60">Your beat license has been processed successfully. You can now download your files.</p>
            </div>
            
            <div className="grid sm:grid-cols-2 gap-4 pt-8">
              <div className="p-4 bg-white/5 rounded-2xl border border-white/10 space-y-2">
                <Download className="mx-auto text-[#6c63ff]" />
                <div className="text-sm font-bold">Download Files</div>
                <button className="w-full bg-[#6c63ff] text-white py-2 rounded-lg text-xs font-bold">Get ZIP</button>
              </div>
              <div className="p-4 bg-white/5 rounded-2xl border border-white/10 space-y-2">
                <Mail className="mx-auto text-[#ff6b6b]" />
                <div className="text-sm font-bold">License PDF</div>
                <div className="text-xs text-white/40">Sent to your email</div>
              </div>
            </div>

            <Link href="/" className="inline-flex items-center gap-2 text-[#6c63ff] font-bold hover:gap-4 transition-all pt-8">
              Back to Marketplace <ArrowRight size={18} />
            </Link>
          </>
        ) : (
          <>
            <div className="w-24 h-24 bg-red-500/20 text-red-500 rounded-full flex items-center justify-center mx-auto">
              <XCircle size={48} />
            </div>
            <div className="space-y-4">
              <h1 className="text-4xl font-bold font-display">Payment Failed</h1>
              <p className="text-white/60">Something went wrong with your transaction. Please try again or contact support.</p>
            </div>
            <Link href="/" className="inline-flex items-center gap-2 text-white font-bold bg-white/10 px-8 py-3 rounded-xl hover:bg-white/20 transition-all pt-4">
              Try Again
            </Link>
          </>
        )}
      </motion.div>
    </div>
  );
}

export default function CallbackPage() {
    return (
        <Suspense fallback={<div>Verifying...</div>}>
            <CallbackContent />
        </Suspense>
    )
}
