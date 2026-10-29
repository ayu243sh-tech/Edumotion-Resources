import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { api } from "@/lib/api";
import { BookOpen, RotateCcw } from "lucide-react";

export default function ChapterDetail() {
  const { chapterId } = useParams();
  const [data, setData] = useState(null);
  const [error, setError] = useState(false);
  const [tab, setTab] = useState("important");
  const [hasNotes, setHasNotes] = useState(false);

  useEffect(() => {
    setData(null);
    setError(false);
    api
      .get(`/resources/chapters/${chapterId}`)
      .then((r) => {
        setData(r.data);
        // open the first tab that actually has content
        const d = r.data;
        if (d.important_questions) setTab("important");
        else if (d.mcq_set) setTab("mcq");
        else if (d.mind_map) setTab("mindmap");
        else if (d.formula_sheet) setTab("formula");
      })
      .catch(() => setError(true));
  }, [chapterId]);

  // Does this chapter have interactive notes?
  useEffect(() => {
    api
      .get("/notes/available")
      .then((r) => setHasNotes(Boolean((r.data || {})[chapterId])))
      .catch(() => setHasNotes(false));
  }, [chapterId]);

  if (error) {
    return (
      <div className="max-w-xl mx-auto px-6 py-20 text-center text-[#78716C]">
        Couldn't load this chapter. <Link to="/" className="text-[#7B1E1E] font-semibold">Back to home</Link>
      </div>
    );
  }
  if (!data) return null;

  const { chapter, mcq_set, important_questions, mind_map, formula_sheet } = data;

  const TABS = [
    { id: "important", label: "Important Questions", available: !!important_questions },
    { id: "mcq", label: "MCQs", available: !!mcq_set },
    { id: "mindmap", label: "Mind Map", available: !!mind_map },
    { id: "formula", label: "Formula Sheet", available: !!formula_sheet },
  ];

  return (
    <div className="max-w-4xl mx-auto px-6 py-10">
      <Link
        to={`/chapters/${chapter.class_level}/${encodeURIComponent(chapter.subject)}`}
        className="text-sm text-[#78716C] hover:text-[#7B1E1E]"
      >
        ← Back to chapters
      </Link>

      <div className="mt-4 mb-6">
        <div className="text-xs uppercase tracking-[0.15em] font-mono-em text-[#78716C]">
          Class {chapter.class_level} · {chapter.subject}
        </div>
        <h1 className="font-display text-3xl font-bold mt-1">{chapter.title}</h1>
      </div>

      {/* Interactive notes button (only shows when this chapter has notes) */}
      {hasNotes && (
        <Link
          to={`/notes/${chapterId}`}
          className="inline-flex items-center gap-2 mb-6 bg-[#7B1E1E] hover:bg-[#611717] text-white text-sm font-semibold rounded-full px-6 py-3"
        >
          <BookOpen className="w-4 h-4" /> Open interactive notes
        </Link>
      )}

      <div className="flex items-center gap-2 mb-8 flex-wrap">
        {TABS.map((t) => (
          <button
            key={t.id}
            disabled={!t.available}
            onClick={() => setTab(t.id)}
            className={`text-sm font-semibold rounded-full px-4 py-2 transition-colors ${
              !t.available
                ? "bg-[#F5F5F4] text-[#B8B4AE] cursor-not-allowed"
                : tab === t.id
                ? "bg-[#7B1E1E] text-white"
                : "bg-white border border-[#E7E5E4] hover:border-[#7B1E1E]"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === "important" && important_questions && (
        <div className="bg-white rounded-[20px] border border-[#E7E5E4] p-6 bento-shadow">
          <div className="space-y-3">
            {important_questions.questions.map((q, i) => (
              <div
                key={i}
                className="flex items-start justify-between gap-4 border-t border-[#F5F5F4] pt-3 first:border-0 first:pt-0"
              >
                <span className="text-sm">{q.q}</span>
                <span className="text-xs font-mono-em text-[#78716C] shrink-0 bg-[#FDE68A]/50 rounded-full px-2 py-1">
                  {q.marks} marks
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === "mcq" && mcq_set && <MiniMcq key={mcq_set.id} setId={mcq_set.id} />}

      {tab === "mindmap" && mind_map && (
        <div className="bg-white rounded-[20px] border border-[#E7E5E4] p-4 bento-shadow">
          <img src={mind_map.image_url} alt="Mind map" className="w-full h-auto rounded-xl" />
        </div>
      )}

      {tab === "formula" && formula_sheet && (
        <div className="bg-white rounded-[20px] border border-[#E7E5E4] p-4 bento-shadow">
          <img src={formula_sheet.image_url} alt="Formula sheet" className="w-full h-auto rounded-xl" />
        </div>
      )}
    </div>
  );
}

// Small inline MCQ runner, fetches full question set on demand
function MiniMcq({ setId }) {
  const [full, setFull] = useState(null);
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    api.get(`/resources/mcq-sets/${setId}`).then((r) => setFull(r.data));
  }, [setId]);

  if (!full) return <div className="text-sm text-[#78716C]">Loading questions...</div>;

  const questions = full.questions;
  const q = questions[current];
  const isLast = current === questions.length - 1;
  const score = submitted
    ? questions.reduce((acc, item, i) => acc + (selected[i] === item.answer ? 1 : 0), 0)
    : 0;

  if (submitted) {
    return (
      <div className="bg-white rounded-[20px] border border-[#E7E5E4] p-8 text-center bento-shadow">
        <div className="font-display text-5xl font-bold text-[#7B1E1E]">{score}/{questions.length}</div>
        <button
          onClick={() => { setSubmitted(false); setSelected({}); setCurrent(0); }}
          className="mt-5 inline-flex items-center gap-2 bg-[#7B1E1E] hover:bg-[#611717] text-white text-sm font-semibold rounded-full px-6 py-3"
        >
          <RotateCcw className="w-4 h-4" /> Try again
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-[20px] border border-[#E7E5E4] p-6 bento-shadow">
      <div className="text-xs text-[#78716C] font-mono-em mb-4">Question {current + 1} of {questions.length}</div>
      <div className="font-display text-lg font-semibold mb-5">{q.q}</div>
      <div className="space-y-2">
        {q.options.map((opt, i) => (
          <button
            key={i}
            onClick={() => setSelected((prev) => ({ ...prev, [current]: i }))}
            className={`w-full text-left px-4 py-3 rounded-xl border transition-colors ${
              selected[current] === i
                ? "border-[#7B1E1E] bg-[#7B1E1E]/5 font-semibold"
                : "border-[#E7E5E4] hover:border-[#7B1E1E]"
            }`}
          >
            {opt}
          </button>
        ))}
      </div>
      <div className="flex justify-between mt-5">
        <button
          onClick={() => setCurrent((c) => Math.max(0, c - 1))}
          disabled={current === 0}
          className="text-sm font-semibold text-[#7B1E1E] disabled:text-[#E7E5E4]"
        >
          ← Prev
        </button>
        {isLast ? (
          <button onClick={() => setSubmitted(true)} className="bg-[#7B1E1E] text-white text-sm font-semibold rounded-full px-5 py-2">
            Submit
          </button>
        ) : (
          <button onClick={() => setCurrent((c) => c + 1)} className="bg-[#7B1E1E] text-white text-sm font-semibold rounded-full px-5 py-2">
            Next →
          </button>
        )}
      </div>
    </div>
  );
}
