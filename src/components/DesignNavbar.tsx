import React from 'react';
import { ArrowRight } from 'lucide-react';

interface DesignNavbarProps {
  onBackToSchools: () => void;
  onContactClick: () => void;
  onHomeClick: () => void;
  onCoursesClick: () => void;
}

export const DesignNavbar: React.FC<DesignNavbarProps> = ({
  onBackToSchools,
  onContactClick,
  onHomeClick,
  onCoursesClick,
}) => {
  return (
    <header className="sticky top-0 z-40 border-b border-zinc-100 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
        {/* Left: E26 | Design School Logo */}
        <button
          type="button"
          onClick={onBackToSchools}
          className="flex items-center gap-2.5 text-left transition hover:opacity-80"
        >
          <span className="font-heading text-xl font-black tracking-tight text-zinc-950">
            E26
          </span>
          <span className="h-5 w-px bg-zinc-300" />
          <span className="text-xs font-semibold leading-tight text-zinc-900">
            Design
            <br />
            School
          </span>
        </button>

        {/* Center Navigation: Home, Courses, Projects, Success Story, Blog */}
        <nav
          aria-label="Design School Navigation"
          className="hidden items-center gap-7 text-sm font-medium text-zinc-800 md:flex"
        >
          <button
            type="button"
            onClick={onHomeClick}
            className="italic text-violet-600 transition hover:text-violet-700"
          >
            Home
          </button>
          <button
            type="button"
            onClick={onCoursesClick}
            className="transition hover:text-zinc-950"
          >
            Courses
          </button>
          <button
            type="button"
            onClick={() => {
              window.location.hash = '#/careers/training/tech';
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="transition hover:text-zinc-950"
          >
            Projects
          </button>
          <button
            type="button"
            onClick={() => {
              window.location.hash = '#/success-story';
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="transition hover:text-zinc-950"
          >
            Success Story
          </button>
          <button
            type="button"
            onClick={() => {
              window.location.hash = '#/blogs';
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="transition hover:text-zinc-950"
          >
            Blog
          </button>
        </nav>

        {/* Right: Outlined Contact Us + Circular Orange Arrow */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onContactClick}
            className="rounded-full border border-orange-400 px-6 py-2 text-xs font-semibold text-zinc-900 transition hover:bg-orange-50 sm:text-sm"
          >
            Contact Us
          </button>
          <button
            type="button"
            onClick={onContactClick}
            aria-label="Contact Us"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-500 text-white shadow-md transition hover:bg-orange-600 active:scale-95"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </header>
  );
};
