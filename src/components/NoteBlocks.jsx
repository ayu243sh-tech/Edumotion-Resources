import { useEffect, useRef, useState } from "react";
import {
  AlertTriangle, BookMarked, CheckCircle2, ChevronDown, ChevronLeft, ChevronRight,
  GraduationCap, Headphones, Lightbulb, RotateCcw, Star, X, ZoomIn,
} from "lucide-react";

// **double stars** become bold
export function Inline({ text }) {
  const parts = String(text ?? "").split(/(\*\*[^*]+\*\*)/g);
  return (
    <>
      {parts.map((p, i) =>
        p.startsWith("**") && p.endsWith("**") && p.length > 4 ? (
          <strong key={i} className="font-semibold text-[#292524]">{p.slice(2, -2)}</strong>
        ) : (
          <span key={i}>{p}</span>
        )
      )}
    </>
  );
}

const CALLOUTS = {
  tip: { icon: Lightbulb, label: "Tip", bg: "#CCFBF1", fg: "#0F766E" },
  important: { icon: Star, label: "Important", bg: "#FBD5D5", fg: "#7B1E1E" },
  exam: { icon: GraduationCap, label: "Exam focus", bg: "#FDE68A", fg: "#92400E" },
  definition: { icon: BookMarked, label: "Definition", bg: "#E0E7FF", fg: "#3730A3" },
  warning: { icon: AlertTriangle, label: "Careful", bg: "#FEE2E2", fg: "#B91C1C" },
};

function Heading({ b, id }) {
  if (b.level === 3) {
    return <h3 id={id} data-outline="3" className="font-display text-xl font-bold mt-8 mb-3 scroll-mt-24">{b.text}</h3>;
  }
  return <h2 id={id} data-outline="2" className="font-display text-2xl md:text-3xl font-bold mt-12 mb-4 scroll-mt-24">{b.text}</h2>;
}

function Callout({ b }) {
  const v = CALLOUTS[b.variant] || CALLOUTS.tip;
  const Icon = v.icon;
  return (
    <div className="my-6 rounded-[20px] p-5 flex gap-4" style={{ background: `${v.bg}99`, border: `1px solid ${v.fg}33` }}>
      <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: v.bg }}>
        <Icon className="w-5 h-5" style={{ color: v.fg }} />
      </div>
      <div className="min-w-0">
        <div className="text-[11px] font-bold uppercase tracking-[0.15em]" style={{ color: v.fg }}>{b.title || v.label}</div>
        <div className="text-[15px] leading-relaxed mt-1 text-[#44403C]"><Inline text={b.text} /></div>
      </div>
    </div>
  );
}

function ListBlock({ b }) {
  const Tag = b.style === "number" ? "ol" : "ul";
  return (
    <Tag className={`my-4 space-y-2 pl-6 text-[15px] leading-relaxed text-[#44403C] marker:text-[#7B1E1E] ${b.style === "number" ? "list-decimal" : "list-disc"}`}>
      {b.items.map((x, i) => <li key={i} className="pl-1"><Inline text={x} /></li>)}
    </Tag>
  );
}

function TableBlock({ b }) {
  return (
    <figure className="my-6">
      <div className="overflow-x-auto rounded-[16px] border border-[#E7E5E4] bg-white bento-shadow">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-[#FDE68A]/50">
              {b.headers.map((h, i) => (
                <th key={i} className="text-left font-display font-semibold px-4 py-3 whitespace-nowrap">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {b.rows.map((r, i) => (
              <tr key={i} className="border-t border-[#F0EEEC] even:bg-[#FAF9F6]">
                {r.map((c, j) => (
                  <td key={j} className={`px-4 py-3 align-top ${j === 0 ? "font-medium" : "text-[#57534E]"}`}><Inline text={c} /></td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {b.caption && <figcaption className="text-xs text-[#78716C] mt-2 px-1">{b.caption}</figcaption>}
    </figure>
  );
}

function ImageBlock({ b }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <figure className="my-6">
      <button
        onClick={() => setOpen(true)}
        className="relative block w-full rounded-[20px] overflow-hidden border border-[#E7E5E4] bg-white bento-shadow"
      >
        <img src={b.url} alt={b.alt || b.caption || "Infographic"} loading="lazy" className="w-full h-auto" />
        <span className="absolute top-3 right-3 bg-black/55 text-white rounded-full px-2.5 py-1 text-xs flex items-center gap-1">
          <ZoomIn className="w-3.5 h-3.5" /> Tap to enlarge
        </span>
      </button>
      {b.caption && <figcaption className="text-xs text-[#78716C] mt-2 px-1">{b.caption}</figcaption>}
      {open && (
        <div className="fixed inset-0 z-[300] bg-black/90 flex items-center justify-center p-3" onClick={() => setOpen(false)}>
          <button className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/15 text-white flex items-center justify-center" aria-label="Close">
            <X className="w-5 h-5" />
          </button>
          <img src={b.url} alt="" className="max-w-full max-h-full object-contain" />
        </div>
      )}
    </figure>
  );
}

function AudioBlock({ b }) {
  const ref = useRef(null);
  const [rate, setRate] = useState(1);
  const setSpeed = (r) => {
    setRate(r);
    if (ref.current) ref.current.playbackRate = r;
  };
  return (
    <div className="my-6 rounded-[20px] border border-[#E7E5E4] bg-white p-5 bento-shadow">
      <div className="flex items-center gap-3 mb-3">
        <div className="w-10 h-10 rounded-xl bg-[#E0E7FF] flex items-center justify-center shrink-0">
          <Headphones className="w-5 h-5 text-[#3730A3]" />
        </div>
        <div className="min-w-0">
          <div className="font-display font-semibold truncate">{b.title || "Audio notes"}</div>
          {b.caption && <div className="text-xs text-[#78716C]">{b.caption}</div>}
        </div>
      </div>
      <audio ref={ref} src={b.url} controls preload="none" className="w-full" />
      <div className="flex items-center gap-2 mt-3">
        <span className="text-xs text-[#78716C]">Speed</span>
        {[1, 1.25, 1.5, 2].map((r) => (
          <button
            key={r}
            onClick={() => setSpeed(r)}
            className={`text-xs font-semibold rounded-full px-3 py-1 ${rate === r ? "bg-[#7B1E1E] text-white" : "bg-[#FAF9F6] border border-[#E7E5E4]"}`}
          >
            {r}x
          </button>
        ))}
      </div>
    </div>
  );
}

function VideoBlock({ b }) {
  return (
    <figure className="my-6">
      <div className="aspect-video rounded-[20px] overflow-hidden bg-black border border-[#E7E5E4]">
        <iframe
          className="w-full h-full"
          src={`https://www.youtube.com/embed/${b.youtube_id}?rel=0`}
          title={b.title || "Video"}
          allow="accelerometer; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
        />
      </div>
      {b.title && <figcaption className="text-xs text-[#78716C] mt-2 px-1">{b.title}</figcaption>}
    </figure>
  );
}

function SlidesBlock({ b }) {
  const [i, setI] = useState(0);
  const touchX = useRef(null);
  const n = b.slides.length;
  const go = (d) => setI((x) => Math.max(0, Math.min(n - 1, x + d)));
  const s = b.slides[i];

  return (
    <div className="my-8">
      {b.title && <div className="text-xs uppercase tracking-[0.2em] font-mono-em text-[#78716C] mb-2">{b.title}</div>}
      <div
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(1);
          if (e.key === "ArrowLeft") go(-1);
        }}
        onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
        onTouchEnd={(e) => {
          if (touchX.current == null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
          touchX.current = null;
        }}
        className="rounded-[24px] overflow-hidden bg-[#7B1E1E] text-white outline-none bento-shadow"
      >
        <div className="min-h-[260px] sm:min-h-[340px] p-6 sm:p-10 flex flex-col justify-center">
          <div className="text-[#F5B400] text-xs font-mono-em tracking-[0.2em] uppercase mb-3">Slide {i + 1} / {n}</div>
          <h4 className="font-display text-2xl sm:text-4xl font-bold leading-tight">{s.title}</h4>
          {s.bullets && (
            <ul className="mt-5 space-y-2.5 text-sm sm:text-lg text-white/90">
              {s.bullets.map((x, k) => (
                <li key={k} className="flex gap-3">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#F5B400] shrink-0" />
                  <span><Inline text={x} /></span>
                </li>
              ))}
            </ul>
          )}
          {s.image && <img src={s.image} alt="" className="mt-5 max-h-48 rounded-xl object-contain self-start" />}
        </div>
        <div className="flex items-center justify-between px-5 py-3 bg-black/20">
          <button onClick={() => go(-1)} disabled={i === 0} aria-label="Previous slide" className="w-9 h-9 rounded-full bg-white/15 flex items-center justify-center disabled:opacity-30">
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-1.5">
            {b.slides.map((_, k) => (
              <button
                key={k}
                onClick={() => setI(k)}
                aria-label={`Go to slide ${k + 1}`}
                className={`h-1.5 rounded-full transition-all ${k === i ? "w-6 bg-[#F5B400]" : "w-1.5 bg-white/40"}`}
              />
            ))}
          </div>
          <button onClick={() => go(1)} disabled={i === n - 1} aria-label="Next slide" className="w-9 h-9 rounded-full bg-white/15 flex items-center justify-center disabled:opacity-30">
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}

function FlipCard({ card }) {
  const [flipped, setFlipped] = useState(false);
  const face = "absolute inset-0 rounded-[20px] p-5 flex items-center justify-center text-center";
  return (
    <button onClick={() => setFlipped((f) => !f)} className="h-44 w-full outline-none" style={{ perspective: 1000 }} aria-label="Flip card">
      <div
        style={{
          position: "relative", width: "100%", height: "100%",
          transformStyle: "preserve-3d", transition: "transform 0.5s",
          transform: flipped ? "rotateY(180deg)" : "none",
        }}
      >
        <div className={`${face} bg-white border border-[#E7E5E4] bento-shadow`} style={{ backfaceVisibility: "hidden" }}>
          <div>
            <div className="text-[10px] uppercase tracking-[0.2em] font-mono-em text-[#78716C] mb-2">Tap to flip</div>
            <div className="font-display font-bold text-lg">{card.front}</div>
          </div>
        </div>
        <div className={`${face} bg-[#7B1E1E] text-white overflow-y-auto`} style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}>
          <div className="text-sm leading-relaxed"><Inline text={card.back} /></div>
        </div>
      </div>
    </button>
  );
}

function FlashcardsBlock({ b }) {
  return (
    <div className="my-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {b.cards.map((c, i) => <FlipCard key={i} card={c} />)}
    </div>
  );
}

function QuizBlock({ b }) {
  const [picked, setPicked] = useState({});
  const answered = Object.keys(picked).length;
  const score = b.questions.reduce((a, q, qi) => a + (picked[qi] === q.answer ? 1 : 0), 0);

  return (
    <div className="my-8 rounded-[20px] border border-[#E7E5E4] bg-white p-5 sm:p-6 bento-shadow">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 font-display font-bold text-lg">
          <CheckCircle2 className="w-5 h-5 text-[#0F766E]" /> Quick check
        </div>
        {answered > 0 && (
          <span className="text-xs font-semibold bg-[#CCFBF1] text-[#0F766E] rounded-full px-3 py-1">
            {score} / {b.questions.length} correct
          </span>
        )}
      </div>

      {b.questions.map((q, qi) => {
        const has = picked[qi] !== undefined;
        return (
          <div key={qi} className="mt-6">
            <div className="font-medium mb-3">{qi + 1}. <Inline text={q.q} /></div>
            <div className="grid sm:grid-cols-2 gap-2">
              {q.options.map((o, oi) => {
                let cls = "border-[#E7E5E4] hover:border-[#7B1E1E]";
                if (has) {
                  if (oi === q.answer) cls = "border-[#0F766E] bg-[#0F766E]/10";
                  else if (oi === picked[qi]) cls = "border-[#B91C1C] bg-[#B91C1C]/10";
                  else cls = "border-[#E7E5E4] opacity-50";
                }
                return (
                  <button
                    key={oi}
                    disabled={has}
                    onClick={() => setPicked((p) => ({ ...p, [qi]: oi }))}
                    className={`text-left text-sm rounded-xl border px-4 py-3 transition-colors ${cls}`}
                  >
                    {o}
                  </button>
                );
              })}
            </div>
            {has && q.explain && (
              <div className="mt-3 text-sm text-[#57534E] bg-[#FAF9F6] rounded-xl p-3"><Inline text={q.explain} /></div>
            )}
          </div>
        );
      })}

      {answered > 0 && (
        <button onClick={() => setPicked({})} className="mt-6 flex items-center gap-1.5 text-sm font-semibold text-[#7B1E1E]">
          <RotateCcw className="w-4 h-4" /> Try again
        </button>
      )}
    </div>
  );
}

function AccordionBlock({ b }) {
  return (
    <div className="my-6 rounded-[20px] border border-[#E7E5E4] bg-white divide-y divide-[#E7E5E4] overflow-hidden bento-shadow">
      {b.items.map((it, i) => (
        <details key={i} className="group">
          <summary className="flex items-center justify-between gap-3 px-5 py-4 cursor-pointer list-none font-medium hover:bg-[#FAF9F6] [&::-webkit-details-marker]:hidden">
            <span>{it.title}</span>
            <ChevronDown className="w-4 h-4 text-[#7B1E1E] shrink-0 transition-transform group-open:rotate-180" />
          </summary>
          <div className="px-5 pb-5 text-[15px] leading-relaxed text-[#44403C]"><Inline text={it.text} /></div>
        </details>
      ))}
    </div>
  );
}

function TimelineBlock({ b }) {
  return (
    <div className="my-8">
      {b.items.map((it, i) => (
        <div key={i} className="relative flex gap-4 pb-6 last:pb-0">
          {i < b.items.length - 1 && <div className="absolute left-[15px] top-8 bottom-0 w-px bg-[#E7E5E4]" />}
          <div className="w-8 h-8 rounded-full bg-[#7B1E1E] text-white text-sm font-bold flex items-center justify-center shrink-0 z-10">{i + 1}</div>
          <div className="pt-0.5 min-w-0">
            <div className="font-display font-semibold">{it.label}</div>
            <div className="text-[15px] leading-relaxed text-[#44403C] mt-1"><Inline text={it.text} /></div>
          </div>
        </div>
      ))}
    </div>
  );
}

function CompareBlock({ b }) {
  const side = (s, tone) => (
    <div className="rounded-[20px] bg-white p-5" style={{ border: `1px solid ${tone}40` }}>
      <div className="font-display font-bold text-lg mb-3" style={{ color: tone }}>{s.title}</div>
      <ul className="space-y-2 text-[15px] text-[#44403C]">
        {s.points.map((p, i) => (
          <li key={i} className="flex gap-2">
            <span className="mt-2 w-1.5 h-1.5 rounded-full shrink-0" style={{ background: tone }} />
            <span><Inline text={p} /></span>
          </li>
        ))}
      </ul>
    </div>
  );
  return <div className="my-6 grid sm:grid-cols-2 gap-4">{side(b.left, "#7B1E1E")}{side(b.right, "#0F766E")}</div>;
}

function FormulaBlock({ b }) {
  return (
    <div className="my-6 rounded-[20px] bg-[#292524] text-white p-5 sm:p-6 bento-shadow">
      <div className="text-[#F5B400] text-xs font-mono-em uppercase tracking-[0.2em] mb-3">
        {b.title || "Formulas"}
      </div>
      <div className="space-y-2.5">
        {b.lines.map((l, i) => (
          <div
            key={i}
            className="flex flex-col sm:flex-row sm:items-baseline sm:gap-4 border-b border-white/10 pb-2.5 last:border-0 last:pb-0"
          >
            <span className="text-white/60 text-xs sm:w-44 shrink-0">{l.label}</span>
            <span className="font-mono-em text-base sm:text-lg text-[#FDE68A] break-words">{l.expr}</span>
          </div>
        ))}
      </div>
    </div>
  );
}


const GRAPH_COLORS = ["#7B1E1E", "#0F766E", "#B45309", "#3730A3"];

function GraphBlock({ b }) {
  const W = 640, H = 400;
  const M = { l: 58, r: 30, t: 22, b: 56 };
  const xMin = b.x_min ?? 0, xMax = b.x_max;
  const yMin = b.y_min ?? 0, yMax = b.y_max;
  const xStep = b.x_step || (xMax - xMin) / 5;
  const yStep = b.y_step || (yMax - yMin) / 5;
  const sx = (x) => M.l + ((x - xMin) / (xMax - xMin)) * (W - M.l - M.r);
  const sy = (y) => H - M.b - ((y - yMin) / (yMax - yMin)) * (H - M.t - M.b);
  const ticks = (min, max, step) => {
    const out = [];
    for (let v = min; v <= max + 1e-9; v += step) out.push(Math.round(v * 100) / 100);
    return out;
  };
  const lines = b.lines || [];
  const markers = b.markers || [];
  const colorOf = (l, i) => l.color || (l.dashed ? "#78716C" : GRAPH_COLORS[i % GRAPH_COLORS.length]);
  const zeroY = yMin < 0 ? sy(0) : null;

  return (
    <figure className="my-8">
      {b.title && <div className="font-display font-semibold mb-2">{b.title}</div>}
      <div className="rounded-[20px] border border-[#E7E5E4] bg-white p-3 sm:p-4 bento-shadow">
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="img" aria-label={b.title || "Graph"}>
          {ticks(yMin, yMax, yStep).map((v) => (
            <g key={`y${v}`}>
              <line x1={M.l} x2={W - M.r} y1={sy(v)} y2={sy(v)} stroke="#F0EEEC" />
              <text x={M.l - 8} y={sy(v) + 4} textAnchor="end" fontSize="11" fill="#78716C">{v}</text>
            </g>
          ))}
          {ticks(xMin, xMax, xStep).map((v) => (
            <g key={`x${v}`}>
              <line x1={sx(v)} x2={sx(v)} y1={M.t} y2={H - M.b} stroke="#F0EEEC" />
              <text x={sx(v)} y={H - M.b + 18} textAnchor="middle" fontSize="11" fill="#78716C">{v}</text>
            </g>
          ))}
          {zeroY !== null && <line x1={M.l} x2={W - M.r} y1={zeroY} y2={zeroY} stroke="#292524" strokeWidth="1.5" />}
          <line x1={M.l} x2={M.l} y1={M.t} y2={H - M.b} stroke="#292524" strokeWidth="1.5" />
          <line x1={M.l} x2={W - M.r} y1={H - M.b} y2={H - M.b} stroke="#292524" strokeWidth="1.5" />
          <text x={(M.l + W - M.r) / 2} y={H - 10} textAnchor="middle" fontSize="12" fontWeight="600" fill="#292524">{b.x_label}</text>
          <text transform={`translate(16 ${(M.t + H - M.b) / 2}) rotate(-90)`} textAnchor="middle" fontSize="12" fontWeight="600" fill="#292524">{b.y_label}</text>

          {lines.map((l, i) => (
            <polyline
              key={i}
              fill="none"
              stroke={colorOf(l, i)}
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray={l.dashed ? "7 5" : undefined}
              points={l.points.map(([x, y]) => `${sx(x)},${sy(y)}`).join(" ")}
            />
          ))}

          {markers.map((m, i) => {
            const right = sx(m.x) > W * 0.7;
            return (
              <g key={i}>
                {m.guide && (
                  <>
                    <line x1={sx(m.x)} x2={sx(m.x)} y1={sy(m.y)} y2={H - M.b} stroke="#78716C" strokeDasharray="3 4" />
                    <line x1={M.l} x2={sx(m.x)} y1={sy(m.y)} y2={sy(m.y)} stroke="#78716C" strokeDasharray="3 4" />
                  </>
                )}
                <circle cx={sx(m.x)} cy={sy(m.y)} r="5.5" fill="#F5B400" stroke="#292524" strokeWidth="1.5" />
                {m.label && (
                  <text
                    x={sx(m.x) + (right ? -10 : 10)}
                    y={sy(m.y) - 9}
                    textAnchor={right ? "end" : "start"}
                    fontSize="12"
                    fontWeight="600"
                    fill="#292524"
                    stroke="#FFFFFF"
                    strokeWidth="4"
                    paintOrder="stroke"
                  >
                    {m.label}
                  </text>
                )}
              </g>
            );
          })}
        </svg>

        <div className="flex flex-wrap gap-x-5 gap-y-1.5 mt-2 px-1 text-xs text-[#57534E]">
          {lines.map((l, i) => (
            <span key={i} className="inline-flex items-center gap-2">
              <svg width="22" height="8" aria-hidden="true">
                <line x1="0" y1="4" x2="22" y2="4" stroke={colorOf(l, i)} strokeWidth="3" strokeDasharray={l.dashed ? "5 3" : undefined} />
              </svg>
              {l.label}
            </span>
          ))}
        </div>
      </div>
      {b.caption && <figcaption className="text-xs text-[#78716C] mt-2 px-1"><Inline text={b.caption} /></figcaption>}
    </figure>
  );
}
// One component that draws any block, based on its "type"
export default function NoteBlock({ b, id }) {
  switch (b.type) {
    case "heading": return <Heading b={b} id={id} />;
    case "text":
      return (
        <p className="my-4 text-[15px] md:text-base leading-relaxed text-[#44403C]">
          <Inline text={b.text} />
        </p>
      );
    case "list": return <ListBlock b={b} />;
    case "callout": return <Callout b={b} />;
    case "table": return <TableBlock b={b} />;
    case "image": return <ImageBlock b={b} />;
    case "audio": return <AudioBlock b={b} />;
    case "video": return <VideoBlock b={b} />;
    case "slides": return <SlidesBlock b={b} />;
    case "flashcards": return <FlashcardsBlock b={b} />;
    case "quiz": return <QuizBlock b={b} />;
    case "accordion": return <AccordionBlock b={b} />;
    case "timeline": return <TimelineBlock b={b} />;
    case "compare": return <CompareBlock b={b} />;
    case "formula": return <FormulaBlock b={b} />;
    case "graph": return <GraphBlock b={b} />;
    default: return null;
  }
}
