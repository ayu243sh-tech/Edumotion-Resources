import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { LayoutGrid, Sparkles, Menu, X } from "lucide-react";
import { signOut } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { LogOut } from "lucide-react"; // add to existing lucide import

const MAIN_SITE_URL = process.env.REACT_APP_MAIN_SITE_URL || "https://edumotion-xi-9dcb.vercel.app";

export default function Navbar() {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const navLink = (to, label, onClick) => {
    const isActive = location.pathname === to;
    return (
      <Link
        to={to}
        onClick={onClick}
        className={`text-sm font-medium transition-colors ${
          isActive ? "text-[#7B1E1E]" : "text-[#292524] hover:text-[#7B1E1E]"
        }`}
      >
        {label}
      </Link>
    );
  };

  return (
    <header className="border-b border-[#E7E5E4] bg-[#FAF9F6] relative">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-[#7B1E1E] flex items-center justify-center shrink-0">
            <Sparkles className="w-4.5 h-4.5 text-[#F5B400]" />
          </div>
          <div>
            <div className="font-display text-lg font-bold leading-none">
              <span className="text-[#292524]">Edu</span>
              <span className="text-[#7B1E1E]">Motion</span>
              <span className="ml-1 align-super text-[10px] font-mono-em text-[#78716C]">RESOURCES</span>
            </div>
            <div className="text-[10px] uppercase tracking-[0.2em] font-mono-em text-[#78716C] mt-0.5">
              Practice. Prepare. Perform.
            </div>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLink("/", "Home")}
          {navLink("/papers", "Papers")}
          {navLink("/premium-books", "Premium Books")}
          {navLink("/sample-papers", "Sample Papers")}
        </nav>

        {/* Desktop "Back to EduMotion" */}
        
          <a href={MAIN_SITE_URL}
          className="hidden md:flex items-center gap-2 bg-[#7B1E1E] text-white text-sm font-semibold rounded-full px-5 py-2.5 hover:bg-[#611717] transition-colors"
        >
          <LayoutGrid className="w-4 h-4" />
          Back to EduMotion
        </a>

        {/* Mobile hamburger button */}
        <button
          onClick={() => setMenuOpen((v) => !v)}
          className="md:hidden w-10 h-10 flex items-center justify-center rounded-xl border border-[#E7E5E4]"
        >
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
        <button
          onClick={() => signOut(auth)}
          className="hidden md:flex items-center gap-2 text-sm font-medium text-[#78716C] hover:text-[#7B1E1E]"
        >
          <LogOut className="w-4 h-4" />
         Log out
      </button>
      </div>

      {/* Mobile dropdown menu */}
      {menuOpen && (
        <div className="md:hidden absolute top-20 left-0 right-0 bg-[#FAF9F6] border-b border-[#E7E5E4] px-6 py-4 flex flex-col gap-4 z-50">
          {navLink("/", "Home", () => setMenuOpen(false))}
          {navLink("/papers", "Papers", () => setMenuOpen(false))}
          {navLink("/premium-books", "Premium Books", () => setMenuOpen(false))}
          {navLink("/sample-papers", "Sample Papers")}
          
          <a href={MAIN_SITE_URL}
            className="flex items-center justify-center gap-2 bg-[#7B1E1E] text-white text-sm font-semibold rounded-full px-5 py-3 mt-2"
          >
            <LayoutGrid className="w-4 h-4" />
            Back to EduMotion
          </a>
        </div>
      )}
    </header>
  );
}
