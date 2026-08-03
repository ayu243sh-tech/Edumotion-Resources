import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { api } from "@/lib/api";
import SectionHeader from "@/components/SectionHeader";
import { BookOpen } from "lucide-react";

export default function SubjectPicker() {
  const { classLevel } = useParams();
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/resources/subjects", { class_level: classLevel }).then((r) => {
      setSubjects(r.data || []);
      setLoading(false);
    });
  }, [classLevel]);

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <Link to="/" className="text-sm text-[#78716C] hover:text-[#7B1E1E]">← Back</Link>
      <div className="mt-4">
        <SectionHeader number="02" eyebrow={`CLASS ${classLevel}`} title="Pick a subject." />
      </div>
      {loading ? (
        <div className="text-[#78716C] text-sm">Loading...</div>
      ) : subjects.length === 0 ? (
        <div className="bg-white rounded-[20px] border border-[#E7E5E4] p-10 text-center text-[#78716C]">
          No subjects available yet for this class.
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {subjects.map((s) => (
            <Link
              key={s.subject}
              to={`/chapters/${classLevel}/${encodeURIComponent(s.subject)}`}
              className="bg-white rounded-[20px] border border-[#E7E5E4] p-5 hover:-translate-y-1 transition-transform bento-shadow bento-shadow-hover"
            >
              <div className="w-10 h-10 rounded-xl bg-[#FDE68A] flex items-center justify-center mb-4">
                <BookOpen className="w-5 h-5 text-[#7B1E1E]" />
              </div>
              <div className="font-display font-semibold text-sm">{s.subject}</div>
              <div className="text-xs text-[#78716C] mt-1">{s.chapter_count} chapters</div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
