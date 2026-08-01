import { Link } from "react-router-dom";
import { FileText, ExternalLink } from "lucide-react";

export default function ResourceCard({ title, subject, classLevel, meta, to, external }) {
  const Wrapper = external ? "a" : Link;
  const wrapperProps = external ? { href: to, target: "_blank", rel: "noopener" } : { to };

  return (
    <Wrapper
      {...wrapperProps}
      className="group bg-white rounded-[20px] border border-[#E7E5E4] p-6 hover:-translate-y-1 transition-transform bento-shadow bento-shadow-hover flex flex-col"
    >
      <div className="w-11 h-11 rounded-xl bg-[#FDE68A] flex items-center justify-center mb-4">
        <FileText className="w-5 h-5 text-[#7B1E1E]" strokeWidth={1.5} />
      </div>
      <div className="text-[10px] uppercase tracking-[0.15em] font-mono-em text-[#78716C] mb-1">
        Class {classLevel} · {subject}
      </div>
      <div className="font-display font-semibold text-base leading-snug flex-1">{title}</div>
      {meta && <div className="text-xs text-[#78716C] mt-2">{meta}</div>}
      <div className="mt-4 flex items-center gap-1 text-sm text-[#7B1E1E] font-semibold">
        Open <ExternalLink className="w-3.5 h-3.5" />
      </div>
    </Wrapper>
  );
}
