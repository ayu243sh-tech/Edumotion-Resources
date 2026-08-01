import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import ResourceCard from "@/components/ResourceCard";
import SectionHeader from "@/components/SectionHeader";

export default function Papers() {
  const [tab, setTab] = useState("sample");
  const [samplePapers, setSamplePapers] = useState([]);
  const [pyqs, setPyqs] = useState([]);
  const [importantQ, setImportantQ] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api.get("/resources/sample-papers"),
      api.get("/resources/pyqs"),
      api.get("/resources/important-questions"),
    ])
      .then(([sp, pyq, iq]) => {
        setSamplePapers(sp.data || []);
        setPyqs(pyq.data || []);
        setImportantQ(iq.data || []);
      })
      .finally(() => setLoading(false));
  }, []);

  const TABS = [
    { id: "sample", label: "Sample Papers" },
    { id: "pyq", label: "Previous Year Papers" },
    { id: "important", label: "Important Questions" },
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <SectionHeader
        number="02"
        eyebrow="PAPERS & QUESTIONS"
        title="Practice like it's exam day."
      />

      <div className="flex items-center gap-2 mb-8 flex-wrap">
        {TABS.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`text-sm font-semibold rounded-full px-4 py-2 transition-colors ${
              tab === t.id
                ? "bg-[#7B1E1E] text-white"
                : "bg-white border border-[#E7E5E4] text-[#292524] hover:border-[#7B1E1E]"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="text-[#78716C] text-sm">Loading...</div>
      ) : (
        <>
          {tab === "sample" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {samplePapers.length === 0 ? (
                <div className="col-span-full bg-white rounded-[20px] border border-[#E7E5E4] p-10 text-center text-[#78716C]">
                  No sample papers yet.
                </div>
              ) : (
                samplePapers.map((p) => (
                  <ResourceCard
                    key={p.id}
                    title={p.title}
                    subject={p.subject}
                    classLevel={p.class_level}
                    meta={`${p.year}${p.marking_scheme_url ? " · with marking scheme" : ""}`}
                    to={p.pdf_url}
                    external
                  />
                ))
              )}
            </div>
          )}

          {tab === "pyq" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {pyqs.length === 0 ? (
                <div className="col-span-full bg-white rounded-[20px] border border-[#E7E5E4] p-10 text-center text-[#78716C]">
                  No previous year papers yet.
                </div>
              ) : (
                pyqs.map((p) => (
                  <ResourceCard
                    key={p.id}
                    title={p.title}
                    subject={p.subject}
                    classLevel={p.class_level}
                    meta={p.year}
                    to={p.pdf_url}
                    external
                  />
                ))
              )}
            </div>
          )}

          {tab === "important" && (
            <div className="space-y-4">
              {importantQ.length === 0 ? (
                <div className="bg-white rounded-[20px] border border-[#E7E5E4] p-10 text-center text-[#78716C]">
                  No important questions yet.
                </div>
              ) : (
                importantQ.map((set) => (
                  <div key={set.id} className="bg-white rounded-[20px] border border-[#E7E5E4] p-6 bento-shadow">
                    <div className="text-[10px] uppercase tracking-[0.15em] font-mono-em text-[#78716C] mb-1">
                      Class {set.class_level} · {set.subject}
                    </div>
                    <div className="font-display font-semibold text-lg mb-4">{set.title}</div>
                    <div className="space-y-3">
                      {set.questions.map((q, i) => (
                        <div key={`${set.id}-q-${i}`} className="flex items-start justify-between gap-4 border-t border-[#F5F5F4] pt-3 first:border-0 first:pt-0">
                          <span className="text-sm text-[#292524]">{q.q}</span>
                          <span className="text-xs font-mono-em text-[#78716C] shrink-0 bg-[#FDE68A]/50 rounded-full px-2 py-1">
                            {q.marks} marks
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
}
