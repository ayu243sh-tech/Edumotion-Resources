import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { api } from "@/lib/api";
import SectionHeader from "@/components/SectionHeader";
import { BookOpen } from "lucide-react";

export default function SamplePapersSubjects() {
  const { classLevel } = useParams();
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/resources/sample-papers", { class_level: classLevel }).then((r) => {
      const papers = r.data || [];
      const bySubject = {};
      papers.forEach((p) => {
        bySubject[p.subject] = (bySubject[p.subject] || 0) + 1;
      });
      setSubjects(Object.entries(bySubject).map(([subject, count]) => ({ subject, count })));
      setLoading(false);
    });
  }, [classLevel]);

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <Link to="/sample-papers" className="text-sm text-[#78716C] hover:text-[#7B1E1E]">← Back</Link>
      <div className="mt-4">
        <SectionHeader number="02" eyebrow={`CLASS ${classLevel}`} title="Pick a subject." />
      </div>

      {loading ? (
        <div className="text-[#78716C] text-sm">Loading...</div>
      ) : subjects.length === 0 ? (
        <div className="bg-white rounded-[20px] border border-[#E7E5E4] p-10 text-center text-[#78716C]">
          No sample papers available yet for this class.
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {subjects.map((s) => (
            <Link
              key={s.subject}
              to={`/sample-papers/${classLevel}/${encodeURIComponent(s.subject)}`}
              className="bg-white rounded-[20px] border border-[#E7E5E4] p-5 hover:-translate-y-1 transition-transform bento-shadow bento-shadow-hover"
            >
              <div className="w-10 h-10 rounded-xl bg-[#FDE68A] flex items-center justify-center mb-4">
                <BookOpen className="w-5 h-5 text-[#7B1E1E]" />
              </div>
              <div className="font-display font-semibold text-sm">{s.subject}</div>
              <div className="text-xs text-[#78716C] mt-1">{s.count} papers</div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
