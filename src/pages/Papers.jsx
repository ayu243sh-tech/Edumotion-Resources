import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "@/lib/api";
import SectionHeader from "@/components/SectionHeader";
import { FileText } from "lucide-react";

export default function Papers() {
  const [tab, setTab] = useState("sample");
  const [samplePapers, setSamplePapers] = useState([]);
  const [pyqs, setPyqs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([api.get("/resources/sample-papers"), api.get("/resources/pyqs")])
      .then(([sp, pyq]) => {
        setSamplePapers(sp.data || []);
        setPyqs(pyq.data || []);
      })
      .finally(() => setLoading(false));
  }, []);

  const items = tab === "sample" ? samplePapers : pyqs;
  const source = tab === "sample" ? "sample-papers" : "pyqs";

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <SectionHeader number="01" eyebrow="PAPERS" title="Practice like it's exam day." />

      <div className="flex items-center gap-2 mb-8">
        <button
          onClick={() => setTab("sample")}
          className={`text-sm font-semibold rounded-full px-4 py-2 ${tab === "sample" ? "bg-[#7B1E1E] text-white" : "bg-white border border-[#E7E5E4]"}`}
        >
          Sample Papers
        </button>
        <button
          onClick={() => setTab("pyq")}
          className={`text-sm font-semibold rounded-full px-4 py-2 ${tab === "pyq" ? "bg-[#7B1E1E] text-white" : "bg-white border border-[#E7E5E4]"}`}
        >
          Previous Year Papers
        </button>
      </div>

      {loading ? (
        <div className="text-[#78716C] text-sm">Loading...</div>
      ) : items.length === 0 ? (
        <div className="bg-white rounded-[20px] border border-[#E7E5E4] p-10 text-center text-[#78716C]">
          Nothing here yet.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {items.map((p) => (
            <Link
              key={p.id}
              to={`/doc/${p.id}?source=${source}&back=/papers`}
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
