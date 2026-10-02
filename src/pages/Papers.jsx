import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import SectionHeader from "@/components/SectionHeader";
import { FileText } from "lucide-react";

export default function Papers() {
  const [tab, setTab] = useState("pyq");
  const [pyqs, setPyqs] = useState([]);
  const [importantQ, setImportantQ] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api.get("/resources/pyqs"),
      api.get("/resources/important-questions"),
    ])
      .then(([pyq, iq]) => {
        setPyqs(pyq.data || []);
        setImportantQ(iq.data || []);
      })
      .finally(() => setLoading(false));
  }, []);

  const TABS = [
    { id: "pyq", label: "Previous Year Papers" },
    { id: "important", label: "Important Questions" },
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <SectionHeader
        number="01"
        eyebrow="PYQS & QUESTIONS"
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
          {tab === "pyq" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {pyqs.length === 0 ? (
                <div className="col-span-full bg-white rounded-[20px] border border-[#E7E5E4] p-10 text-center text-[#78716C]">
                  No previous year papers yet.
                </div>
              ) : (
                pyqs.map((p) => (
                  <a
                    key={p.id}
                    href={`/doc/${p.id}?source=pyqs&back=/papers`}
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
                  </a>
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
                        <div
                          key={`${set.id}-q-${i}`}
                          className="flex items-start justify-between gap-4 border-t border-[#F5F5F4] pt-3 first:border-0 first:pt-0"
                        >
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
