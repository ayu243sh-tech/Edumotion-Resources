import { Link } from "react-router-dom";
import { Sigma, Globe, BookOpen, Sparkles, Cpu, Atom, FlaskConical, Dna } from "lucide-react";

const SUBJECTS = [
  { name: "Mathematics", icon: Sigma, bg: "bg-[#FBD5D5]", color: "text-[#7B1E1E]" },
  { name: "Geography", icon: Globe, bg: "bg-[#D1FAE5]", color: "text-[#065F46]" },
  { name: "English", icon: BookOpen, bg: "bg-[#D1FAE5]", color: "text-[#065F46]" },
  { name: "Hindi", icon: Sparkles, bg: "bg-[#FDE68A]", color: "text-[#92400E]" },
  { name: "Computer", icon: Cpu, bg: "bg-[#E0E7FF]", color: "text-[#3730A3]" },
  { name: "Physics", icon: BookOpen, bg: "bg-[#FBD5D5]", color: "text-[#7B1E1E]" },
  { name: "Chemistry", icon: FlaskConical, bg: "bg-[#FBD5D5]", color: "text-[#7B1E1E]" },
  { name: "Biology", icon: Dna, bg: "bg-[#D1FAE5]", color: "text-[#065F46]" },
  { name: "History", icon: BookOpen, bg: "bg-[#FDE68A]", color: "text-[#92400E]" },
  { name: "Political Science", icon: BookOpen, bg: "bg-[#FBD5D5]", color: "text-[#7B1E1E]" },
  { name: "Economics", icon: BookOpen, bg: "bg-[#FDE68A]", color: "text-[#92400E]" },
  { name: "Physical Education", icon: Atom, bg: "bg-[#D1FAE5]", color: "text-[#065F46]" },
];

export default function SubjectFilterTiles() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
      {SUBJECTS.map((s) => {
        const Icon = s.icon;
        return (
          <Link
            key={s.name}
            to={`/mcqs?subject=${encodeURIComponent(s.name)}`}
            data-testid={`subject-tile-${s.name.toLowerCase().replace(/\s+/g, "-")}`}
            className="bg-white rounded-[20px] border border-[#E7E5E4] p-5 hover:-translate-y-1 transition-transform bento-shadow bento-shadow-hover"
          >
            <div className={`w-10 h-10 rounded-xl ${s.bg} flex items-center justify-center mb-4`}>
              <Icon className={`w-5 h-5 ${s.color}`} />
            </div>
            <div className="font-display font-semibold text-sm text-[#292524]">
              {s.name}
            </div>
          </Link>
        );
      })}
    </div>
  );
}
