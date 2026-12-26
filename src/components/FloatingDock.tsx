import React, { useState } from 'react';
import { MessageCircle, Mail, X, Send } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface FloatingDockProps {
  onOpenConsult: () => void;
}

export const FloatingDock: React.FC<FloatingDockProps> = ({ onOpenConsult }) => {
  const [bubbleOpen, setBubbleOpen] = useState(false);

  return (
    <div className="fixed bottom-5 right-5 z-[100] flex flex-col items-end gap-3">
      <AnimatePresence>
        {bubbleOpen && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.94 }}
            className="w-72 rounded-2xl border border-zinc-200 bg-white p-4 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-green-500" />
                <span className="font-heading text-sm font-bold text-zinc-950">
                  E26 Media Team
                </span>
              </div>
              <button
                type="button"
                onClick={() => setBubbleOpen(false)}
                className="text-zinc-400 hover:text-zinc-700"
                aria-label="Close quick chat"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-zinc-600">
              Hi there! Need a custom website, ERP software, mobile app, or AI chatbot? Get a fixed quote within 24 hours.
            </p>
            <div className="mt-3 flex flex-col gap-2">
              <button
                type="button"
                onClick={() => {
                  setBubbleOpen(false);
                  onOpenConsult();
                }}
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-zinc-950 py-2 text-xs font-semibold text-white hover:bg-green-600"
              >
                <Send className="h-3.5 w-3.5" />
                Start Project Quote
              </button>
              <a
                href="https://wa.me/918495901407?text=Hi%20E26%20Media%2C%20I%20would%20like%20to%20discuss%20a%20software%20%2F%20website%20project."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-green-200 bg-green-50 py-2 text-xs font-semibold text-green-700 hover:bg-green-100"
              >
                Chat on WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* WhatsApp quick button */}
      <a
        href="https://wa.me/918495901407"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp E26 Media"
        className="flex h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-[#25D366]/65 text-white shadow-lg shadow-green-600/20 backdrop-blur-md transition-all hover:scale-110 hover:bg-[#25D366]/85"
      >
        <MessageCircle className="h-5 w-5" />
      </a>

      {/* Interactive Quote / Greeting pill */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => setBubbleOpen((v) => !v)}
          className="hidden rounded-full border border-zinc-200/70 bg-white/75 px-3.5 py-1.5 text-xs font-semibold text-zinc-900 shadow-lg backdrop-blur-md transition hover:border-green-500 hover:bg-white/95 sm:inline-flex"
        >
          Hi there..! 👋
        </button>
        <button
          type="button"
          onClick={() => setBubbleOpen((v) => !v)}
          aria-label="Open quick enquiry"
          className="relative flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-zinc-950/60 text-white shadow-xl backdrop-blur-md transition-all hover:scale-110 hover:bg-zinc-950/85"
        >
          <Mail className="h-5 w-5" />
          <span className="absolute right-0.5 top-0.5 h-3 w-3 rounded-full border-2 border-white bg-green-500" />
        </button>
      </div>
    </div>
  );
};
