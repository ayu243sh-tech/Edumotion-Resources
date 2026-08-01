import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { api } from "@/lib/api";
import { CheckCircle2, XCircle, RotateCcw } from "lucide-react";

export default function McqPractice() {
  const { setId } = useParams();
  const [mcqSet, setMcqSet] = useState(null);
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState({}); // { questionIndex: optionIndex }
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    api.get(`/resources/mcq-sets/${setId}`).then((r) => setMcqSet(r.data));
  }, [setId]);

  if (!mcqSet) return null;

  const questions = mcqSet.questions;
  const q = questions[current];
  const isLast = current === questions.length - 1;
  const answeredCount = Object.keys(selected).length;

  const choose = (optionIndex) => {
    if (submitted) return;
    setSelected((prev) => ({ ...prev, [current]: optionIndex }));
  };

  const score = submitted
    ? questions.reduce((acc, item, i) => acc + (selected[i] === item.answer ? 1 : 0), 0)
    : 0;

  const restart = () => {
    setSelected({});
    setSubmitted(false);
    setCurrent(0);
  };

  if (submitted) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-16">
        <div className="bg-white rounded-[20px] border border-[#E7E5E4] p-10 text-center bento-shadow">
          <div className="text-xs uppercase tracking-[0.2em] font-mono-em text-[#78716C]">Results</div>
          <div className="font-display text-6xl font-bold mt-3 text-[#7B1E1E]">
            {score}/{questions.length}
          </div>
          <p className="text-[#78716C] mt-2">
            {score === questions.length ? "Perfect score! 🎉" : "Nice work — review what you missed below."}
          </p>
          <button
            onClick={restart}
            className="mt-6 inline-flex items-center gap-2 bg-[#7B1E1E] hover:bg-[#611717] text-white text-sm font-semibold rounded-full px-6 py-3 transition-colors"
          >
            <RotateCcw className="w-4 h-4" /> Try again
          </button>
        </div>

        <div className="mt-8 space-y-3">
          {questions.map((item, i) => {
            const correct = selected[i] === item.answer;
            return (
              <div key={`review-${i}`} className="bg-white rounded-[20px] border border-[#E7E5E4] p-5">
                <div className="flex items-start gap-3">
                  {correct ? (
                    <CheckCircle2 className="w-5 h-5 text-[#0F766E] shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="w-5 h-5 text-[#B91C1C] shrink-0 mt-0.5" />
                  )}
                  <div className="flex-1">
                    <div className="text-sm font-medium">{item.q}</div>
                    <div className="text-xs text-[#78716C] mt-1">
                      Correct answer: <span className="text-[#292524]">{item.options[item.answer]}</span>
                      {!correct && selected[i] !== undefined && (
                        <> · Your answer: <span className="text-[#B91C1C]">{item.options[selected[i]]}</span></>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-6 py-10">
      <Link to="/mcqs" className="text-sm text-[#78716C] hover:text-[#7B1E1E]">← Back to MCQ sets</Link>

      <div className="mt-4 mb-6">
        <div className="text-xs uppercase tracking-[0.15em] font-mono-em text-[#78716C]">
          Class {mcqSet.class_level} · {mcqSet.subject}
        </div>
        <h1 className="font-display text-2xl font-bold mt-1">{mcqSet.title}</h1>
      </div>

      <div className="flex items-center justify-between mb-4">
        <span className="text-sm text-[#78716C] font-mono-em">
          Question {current + 1} of {questions.length}
        </span>
        <span className="text-sm text-[#78716C] font-mono-em">{answeredCount} answered</span>
      </div>

      <div className="h-1.5 bg-[#F5F5F4] rounded-full overflow-hidden mb-8">
        <div
          className="h-full bg-[#F5B400] rounded-full transition-all"
          style={{ width: `${((current + 1) / questions.length) * 100}%` }}
        />
      </div>

      <div className="bg-white rounded-[20px] border border-[#E7E5E4] p-8 bento-shadow">
        <div className="font-display text-xl font-semibold mb-6">{q.q}</div>
        <div className="space-y-3">
          {q.options.map((opt, i) => {
            const isSelected = selected[current] === i;
            return (
              <button
                key={`opt-${i}`}
                onClick={() => choose(i)}
                className={`w-full text-left px-5 py-4 rounded-2xl border transition-colors ${
                  isSelected
                    ? "border-[#7B1E1E] bg-[#7B1E1E]/5 font-semibold"
                    : "border-[#E7E5E4] hover:border-[#7B1E1E]"
                }`}
              >
                {opt}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex items-center justify-between mt-6">
        <button
          onClick={() => setCurrent((c) => Math.max(0, c - 1))}
          disabled={current === 0}
          className="text-sm font-semibold text-[#7B1E1E] disabled:text-[#E7E5E4] disabled:cursor-not-allowed"
        >
          ← Previous
        </button>

        {isLast ? (
          <button
            onClick={() => setSubmitted(true)}
            className="bg-[#7B1E1E] hover:bg-[#611717] text-white text-sm font-semibold rounded-full px-6 py-3 transition-colors"
          >
            Submit
          </button>
        ) : (
          <button
            onClick={() => setCurrent((c) => Math.min(questions.length - 1, c + 1))}
            className="bg-[#7B1E1E] hover:bg-[#611717] text-white text-sm font-semibold rounded-full px-6 py-3 transition-colors"
          >
            Next →
          </button>
        )}
      </div>
    </div>
  );
}
