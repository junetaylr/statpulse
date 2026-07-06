import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 px-6 pt-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-3xl px-6 py-4 shadow-[0_8px_32px_rgba(0,0,0,0.35)]">
        
        {/* Left Side: Logo Branding */}
        <div className="flex items-center space-x-3">
          <div className="w-3 h-3 rounded-full bg-red-600 animate-pulse" />
          <span className="text-xl font-black tracking-wider text-white uppercase">
            STAT<span className="text-red-500">PULSE</span>
          </span>
          <span className="hidden sm:inline-block text-[10px] uppercase font-bold text-zinc-400 bg-white/[0.04] px-3 py-1 rounded-full tracking-widest border border-white/10">
          Live Sports
          </span>
        </div>

        {/* Right Side: Clear Spaced Navigation Links */}
        <div className="flex items-center space-x-8">
          <Link 
            href="/" 
            className="text-sm font-semibold uppercase tracking-wider text-zinc-400 hover:text-white transition-all duration-300 py-1 relative group"
          >
            Scoreboard
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-red-600 transition-all group-hover:w-full" />
          </Link>
          
          <Link 
            href="/standings" 
            className="text-sm font-bold uppercase tracking-wide text-zinc-300 hover:text-red-500 transition-colors py-1 relative group"
          >
            Standings
            <span className="absolute -bottom-2 left-0 w-0 h-px bg-red-500 transition-all duration-300 group-hover:w-full" />
          </Link>
        </div>

      </div>
    </nav>
  );
}