import { Link, useLocation } from "react-router-dom";
import { LayoutGrid, Sparkles } from "lucide-react";

const MAIN_SITE_URL = process.env.REACT_APP_MAIN_SITE_URL || "https://edumotion-xi-9dcb.vercel.app";

export default function Navbar() {
  const location = useLocation();

  const navLink = (to, label) => {
    const isActive = location.pathname === to;
    return (
      <Link
        to={to}
        className={`text-sm font-medium transition-colors ${
          isActive ? "text-[#7B1E1E]" : "text-[#292524] hover:text-[#7B1E1E]"
        }`}
      >
        {label}
      </Link>
    );
  };

  return (
    <header className="border-b border-[#E7E5E4] bg-[#FAF9F6]">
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

        <nav className="hidden md:flex items-center gap-8">
          {navLink("/", "Home")}
          {navLink("/mcqs", "MCQs")}
          {navLink("/papers", "Papers")}
          {navLink("/mind-maps", "Mind Maps")}
        </nav>

        
         <a href={MAIN_SITE_URL}
          className="flex items-center gap-2 bg-[#7B1E1E] text-white text-sm font-semibold rounded-full px-5 py-2.5 hover:bg-[#611717] transition-colors"
        >
          <LayoutGrid className="w-4 h-4" />
          Back to EduMotion
        </a>
      </div>
    </header>
  );
}
