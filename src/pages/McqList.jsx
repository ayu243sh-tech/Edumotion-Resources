import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import MCQCard from "@/components/MCQCard";
import SectionHeader from "@/components/SectionHeader";

export default function McqList() {
  const [sets, setSets] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/resources/mcq-sets")
      .then((r) => setSets(r.data || []))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <SectionHeader
        number="01"
        eyebrow="MCQ PRACTICE"
        title="100 questions, straight to the point."
      />
      {loading ? (
        <div className="text-[#78716C] text-sm">Loading...</div>
      ) : sets.length === 0 ? (
        <div className="bg-white rounded-[20px] border border-[#E7E5E4] p-10 text-center text-[#78716C]">
          No MCQ sets available yet.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {sets.map((s) => (
            <MCQCard key={s.id} mcqSet={s} />
          ))}
        </div>
      )}
    </div>
  );
}
