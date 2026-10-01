import { Link } from "react-router-dom";
import SectionHeader from "@/components/SectionHeader";

const CLASSES = [
  { level: "9", label: "Class 9", tag: "Foundation Builder" },
  { level: "10", label: "Class 10", tag: "Board Year" },
  { level: "11", label: "Class 11", tag: "Stream Choice" },
  { level: "12", label: "Class 12", tag: "Final Push" },
];
const ACCENTS = ["bg-[#FBD5D5]", "bg-[#FBD5D5]", "bg-[#FDE68A]", "bg-[#FDE68A]"];

export default function SamplePapersHome() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <SectionHeader number="01" eyebrow="SAMPLE PAPERS" title="Which class are you in?" />
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {CLASSES.map((c, i) => (
          <Link
            key={c.level}
            to={`/sample-papers/${c.level}`}
            className="group relative bg-white rounded-[20px] border border-[#E7E5E4] p-6 overflow-hidden hover:-translate-y-1 transition-transform bento-shadow bento-shadow-hover"
          >
            <div className={`absolute -top-8 -right-8 w-28 h-28 rounded-full ${ACCENTS[i]} opacity-70`} />
            <div className="relative">
              <div className="text-xs font-mono-em text-[#78716C] mb-6">0{i + 1}</div>
              <div className="font-display text-2xl font-bold text-[#292524]">{c.label}</div>
              <div className="text-sm text-[#78716C] mt-1">{c.tag}</div>
              <div className="mt-4 text-[#7B1E1E] font-semibold">→</div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
