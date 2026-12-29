import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';

export const PosterPopup: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setIsOpen(true);
    }, 3000);

    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      onClick={() => setIsOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-label="VTU Approved Internships Poster"
    >
      <div
        className="relative w-full max-w-md animate-in fade-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => setIsOpen(false)}
          aria-label="Close poster"
          className="absolute -right-2 -top-2 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white text-neutral-900 shadow-lg transition hover:scale-105 hover:bg-neutral-100 focus:outline-none focus:ring-2 focus:ring-orange-500"
        >
          <X className="h-5 w-5" />
        </button>

        <img
          src="/vtu-internship-poster.jpg"
          alt="E26 VTU Approved Internships Poster"
          className="max-h-[85vh] w-full rounded-2xl object-contain shadow-2xl"
        />
      </div>
    </div>
  );
};
