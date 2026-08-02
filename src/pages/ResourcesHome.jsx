import { Link } from "react-router-dom";
import { ListChecks, FileText, Image as ImageIcon } from "lucide-react";
import SectionHeader from "@/components/SectionHeader";
import ClassFilterTiles from "@/components/ClassFilterTiles";
import SubjectFilterTiles from "@/components/SubjectFilterTiles";

export default function ResourcesHome() {
  const sections = [
    { to: "/mcqs", icon: ListChecks, label: "MCQ Practice", desc: "100 scored questions per subject", bg: "#CCFBF1", accent: "#0F766E" },
    { to: "/papers", icon: FileText, label: "Papers & Questions", desc: "Sample papers, PYQs, important questions", bg: "#FDE68A", accent: "#7B1E1E" },
    { to: "/mind-maps", icon: ImageIcon, label: "Mind Maps", desc: "Visual chapter summaries", bg: "#FBD5D5", accent: "#7B1E1E" },
  ];

  return (
    <div className="bg-[#FAF9F6] min-h-screen">
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-12">
        <div className="inline-flex items-center gap-2 bg-[#FDE68A]/60 rounded-full px-4 py-1.5 mb-6">
          <span className="text-xs font-mono-em tracking-[0.15em] text-[#92400E]">
            CLASSES 9 – 12 · CBSE
          </span>
        </div>

        <h1 className="font-display text-5xl md:text-6xl font-bold leading-[1.05] mb-6">
          Everything for exam day.
          <br />
          <span className="text-[#7B1E1E] italic">One toolkit.</span>
        </h1>

        <p className="text-[#78716C] text-base max-w-xl mb-12">
          MCQs, sample papers, previous year questions, and mind maps — built to get you exam-ready, fast.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-6 pb-16">
        <SectionHeader number="01" eyebrow="BROWSE BY CLASS" title="Which class are you in?" />
        <ClassFilterTiles />
      </div>

      <div className="max-w-7xl mx-auto px-6 pb-16">
        <SectionHeader number="02" eyebrow="SUBJECTS" title="Pick a subject." />
        <SubjectFilterTiles />
      </div>

      <div className="max-w-7xl mx-auto px-6 pb-16">
        <SectionHeader number="03" eyebrow="GET STARTED" title="Pick a study tool." />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {sections.map(({ to, icon: Icon, label, desc, bg, accent }) => (
            <Link
              key={to}
              to={to}
              className="group bg-white rounded-[20px] border border-[#E7E5E4] p-8 hover:-translate-y-1 transition-transform bento-shadow bento-shadow-hover"
            >
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5" style={{ background: bg }}>
                <Icon className="w-6 h-6" style={{ color: accent }} strokeWidth={1.5} />
              </div>
              <div className="font-display text-xl font-bold">{label}</div>
              <div className="text-sm text-[#78716C] mt-2">{desc}</div>
              <div className="mt-5 text-sm text-[#7B1E1E] font-semibold">Explore →</div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
