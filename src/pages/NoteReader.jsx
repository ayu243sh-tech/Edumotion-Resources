import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Clock, List } from "lucide-react";
import { api } from "@/lib/api";
import NoteBlock from "@/components/notes/NoteBlocks";
import MyNotes from "@/components/notes/MyNotes";

export default function NoteReader() {
  const { chapterId } = useParams();
  const [note, setNote] = useState(null);
  const [status, setStatus] = useState("loading"); // loading | ok | missing
  const [progress, setProgress] = useState(0);
  const [activeId, setActiveId] = useState(null);
  const [tocOpen, setTocOpen] = useState(false);

  useEffect(() => {
    setStatus("loading");
    api
      .get(`/notes/${chapterId}`)
      .then((r) => { setNote(r.data); setStatus("ok"); })
      .catch(() => setStatus("missing"));
  }, [chapterId]);

  const outline = useMemo(() => {
    if (!note) return [];
    return note.blocks
      .map((b, i) => ({ b, i }))
      .filter(({ b }) => b.type === "heading")
      .map(({ b, i }) => ({ id: `sec-${i}`, text: b.text, level: b.level || 2 }));
  }, [note]);

  // Reading progress
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(h > 0 ? Math.min(1, window.scrollY / h) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [note]);

  // Which section is on screen
  useEffect(() => {
    if (outline.length === 0) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActiveId(e.target.id)),
      { rootMargin: "-90px 0px -70% 0px" }
    );
    outline.forEach((o) => {
      const el = document.getElementById(o.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [outline]);

  const jump = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    setTocOpen(false);
  };

  if (status === "loading") return null;

  if (status === "missing") {
    return (
      <div className="max-w-xl mx-auto px-6 py-20 text-center">
        <div className="font-display text-2xl font-bold">Notes coming soon</div>
        <p className="text-[#78716C] mt-2">Interactive notes for this chapter haven't been added yet.</p>
        <Link to={`/chapter/${chapterId}`} className="inline-block mt-5 text-[#7B1E1E] font-semibold">
          ← Back to the chapter
        </Link>
      </div>
    );
  }

  const chapter = note.chapter || {};

  return (
    <div data-testid="note-reader-page">
      <div className="fixed top-0 inset-x-0 h-1 z-[260]">
        <div className="h-full bg-[#F5B400] transition-[width] duration-150" style={{ width: `${progress * 100}%` }} />
      </div>

      <div className="max-w-6xl mx-auto px-5 py-8">
        <Link
          to={`/chapter/${chapterId}`}
          className="inline-flex items-center gap-1.5 text-sm text-[#78716C] hover:text-[#7B1E1E]"
        >
          <ArrowLeft className="w-4 h-4" /> Back to chapter
        </Link>

        <header className="mt-4 mb-8 rounded-[24px] bg-white border border-[#E7E5E4] p-6 md:p-8 bento-shadow">
          <div className="text-xs uppercase tracking-[0.2em] font-mono-em text-[#78716C]">
            Interactive notes{chapter.subject ? ` · ${chapter.subject}` : ""}
            {chapter.class_level ? ` · Class ${chapter.class_level}` : ""}
          </div>
          <h1 className="font-display text-3xl md:text-5xl font-bold mt-2 leading-tight">{note.title}</h1>
          {note.summary && <p className="text-[#57534E] mt-3 max-w-3xl leading-relaxed">{note.summary}</p>}
          {note.read_minutes && (
            <div className="inline-flex items-center gap-1.5 mt-4 text-xs font-semibold bg-[#FDE68A]/60 text-[#92400E] rounded-full px-3 py-1.5">
              <Clock className="w-3.5 h-3.5" /> {note.read_minutes} min read
            </div>
          )}
        </header>

        {outline.length > 0 && (
          <div className="lg:hidden mb-6">
            <button
              onClick={() => setTocOpen((v) => !v)}
              className="flex items-center gap-2 text-sm font-semibold bg-white border border-[#E7E5E4] rounded-full px-4 py-2"
            >
              <List className="w-4 h-4" /> Contents
            </button>
            {tocOpen && (
              <div className="mt-2 bg-white border border-[#E7E5E4] rounded-[16px] p-3 space-y-1">
                {outline.map((o) => (
                  <button
                    key={o.id}
                    onClick={() => jump(o.id)}
                    className={`block w-full text-left text-sm rounded-lg px-3 py-2 hover:bg-[#FAF9F6] ${o.level === 3 ? "pl-6 text-[#78716C]" : "font-medium"}`}
                  >
                    {o.text}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        <div className="lg:grid lg:grid-cols-[230px_minmax(0,1fr)] lg:gap-10">
          {outline.length > 0 && (
            <aside className="hidden lg:block">
              <nav className="sticky top-24">
                <div className="text-xs uppercase tracking-[0.2em] font-mono-em text-[#78716C] mb-3">Contents</div>
                <div className="space-y-0.5 border-l border-[#E7E5E4]">
                  {outline.map((o) => (
                    <button
                      key={o.id}
                      onClick={() => jump(o.id)}
                      className={`block w-full text-left text-sm py-1.5 -ml-px border-l-2 transition-colors ${
                        o.level === 3 ? "pl-7" : "pl-4"
                      } ${
                        activeId === o.id
                          ? "border-[#7B1E1E] text-[#7B1E1E] font-semibold"
                          : "border-transparent text-[#78716C] hover:text-[#292524]"
                      }`}
                    >
                      {o.text}
                    </button>
                  ))}
                </div>
              </nav>
            </aside>
          )}

          <article className="min-w-0 pb-24">
            {note.blocks.map((b, i) => (
              <NoteBlock key={i} b={b} id={`sec-${i}`} />
            ))}

            <div className="mt-14 rounded-[24px] bg-[#7B1E1E] text-white p-6 md:p-8">
              <div className="font-display text-2xl font-bold">Finished reading?</div>
              <p className="text-white/80 mt-1 text-sm">Practise this chapter with MCQs and important questions.</p>
              <Link
                to={`/chapter/${chapterId}`}
                className="inline-block mt-4 bg-[#F5B400] hover:bg-[#D99E00] text-[#292524] text-sm font-semibold rounded-full px-6 py-3"
              >
                Practise this chapter →
              </Link>
            </div>
          </article>
        </div>
      </div>

      <MyNotes key={chapterId} chapterId={chapterId} title={note.title} />
    </div>
  );
}
