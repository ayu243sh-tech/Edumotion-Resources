import { Link } from "react-router-dom";
import { ListChecks } from "lucide-react";

export default function MCQCard({ mcqSet }) {
  return (
    <Link
      to={`/mcqs/${mcqSet.id}`}
      className="group bg-white rounded-[20px] border border-[#E7E5E4] p-6 hover:-translate-y-1 transition-transform bento-shadow bento-shadow-hover flex flex-col"
    >
      <div className="w-11 h-11 rounded-xl bg-[#CCFBF1] flex items-center justify-center mb-4">
        <ListChecks className="w-5 h-5 text-[#0F766E]" strokeWidth={1.5} />
      </div>
      <div className="text-[10px] uppercase tracking-[0.15em] font-mono-em text-[#78716C] mb-1">
        Class {mcqSet.class_level} · {mcqSet.subject}
      </div>
      <div className="font-display font-semibold text-base leading-snug flex-1">{mcqSet.title}</div>
      <div className="text-xs text-[#78716C] mt-2">{mcqSet.question_count} questions</div>
      <div className="mt-4 text-sm text-[#7B1E1E] font-semibold">Start practice →</div>
    </Link>
  );
}
