import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { api } from "@/lib/api";
import SectionHeader from "@/components/SectionHeader";
import { FileText } from "lucide-react";

export default function SamplePapersList() {
  const { classLevel, subject } = useParams();
  const [papers, setPapers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/resources/sample-papers", { class_level: classLevel, subject }).then((r) => {
      setPapers(r.data || []);
      setLoading(false);
    });
  }, [classLevel, subject]);

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <Link to={`/sample-papers/${classLevel}`} className="text-sm text-[#78716C] hover:text-[#7B1E1E]">← Back to subjects</Link>
      <div className="mt-4">
        <SectionHeader number="03" eyebrow={`${subject} · Class ${classLevel}`} title="Sample papers." />
      </div>

      {loading ? (
        <div className="text-[#78716C] text-sm">Loading...</div>
      ) : papers.length === 0 ? (
        <div className="bg-white rounded-[20px] border border-[#E7E5E4] p-10 text-center text-[#78716C]">
          No sample papers available yet for this subject.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {papers.map((p) => (
            <Link
              key={p.id}
              to={`/doc/${p.id}?source=sample-papers&back=/sample-papers/${classLevel}/${encodeURIComponent(subject)}`}
              className="group bg-white rounded-[20px] border border-[#E7E5E4] p-6 hover:-translate-y-1 transition-transform bento-shadow bento-shadow-hover"
            >
              <div className="w-11 h-11 rounded-xl bg-[#FDE68A] flex items-center justify-center mb-4">
                <FileText className="w-5 h-5 text-[#7B1E1E]" strokeWidth={1.5} />
              </div>
              <div className="text-[10px] uppercase tracking-[0.15em] font-mono-em text-[#78716C] mb-1">
                Class {p.class_level} · {p.subject}
              </div>
              <div className="font-display font-semibold text-base">{p.title}</div>
              <div className="text-xs text-[#78716C] mt-2">{p.year}</div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
