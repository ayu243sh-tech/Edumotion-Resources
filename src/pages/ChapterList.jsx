import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { api } from "@/lib/api";
import SectionHeader from "@/components/SectionHeader";
import { ChevronRight } from "lucide-react";

export default function ChapterList() {
  const { classLevel, subject } = useParams();
  const [chapters, setChapters] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/resources/chapters", { class_level: classLevel, subject }).then((r) => {
      setChapters(r.data || []);
      setLoading(false);
    });
  }, [classLevel, subject]);

  return (
    <div className="max-w-3xl mx-auto px-6 py-10">
      <Link to={`/subjects/${classLevel}`} className="text-sm text-[#78716C] hover:text-[#7B1E1E]">← Back</Link>
      <div className="mt-4">
        <SectionHeader number="03" eyebrow={`${subject} · Class ${classLevel}`} title="Pick a chapter." />
      </div>
      {loading ? (
        <div className="text-[#78716C] text-sm">Loading...</div>
      ) : chapters.length === 0 ? (
        <div className="bg-white rounded-[20px] border border-[#E7E5E4] p-10 text-center text-[#78716C]">
          No chapters available yet.
        </div>
      ) : (
        <div className="space-y-2">
          {chapters.map((c) => (
            <Link
              key={c.id}
              to={`/chapter/${c.id}`}
              className="flex items-center justify-between bg-white rounded-[16px] border border-[#E7E5E4] px-5 py-4 hover:border-[#7B1E1E] transition-colors"
            >
              <span className="font-medium text-sm">{c.title}</span>
              <ChevronRight className="w-4 h-4 text-[#7B1E1E]" />
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
