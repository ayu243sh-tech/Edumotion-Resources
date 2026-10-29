import { useEffect, useState } from "react";
import { Download, Pencil, X } from "lucide-react";

export default function MyNotes({ chapterId, title }) {
  const key = `edumotion_mynotes_${chapterId}`;
  const [open, setOpen] = useState(false);
  const [text, setText] = useState(() => {
    try { return localStorage.getItem(key) || ""; } catch { return ""; }
  });
  const [saved, setSaved] = useState(true);

  useEffect(() => {
    setSaved(false);
    const t = setTimeout(() => {
      try { localStorage.setItem(key, text); } catch {}
      setSaved(true);
    }, 600);
    return () => clearTimeout(t);
  }, [text, key]);

  const download = () => {
    const blob = new Blob([`${title}\n\n${text}`], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${title.replace(/[^a-z0-9]+/gi, "-")}-my-notes.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-5 right-5 z-[240] flex items-center gap-2 bg-[#7B1E1E] hover:bg-[#611717] text-white text-sm font-semibold rounded-full px-5 py-3 shadow-lg"
      >
        <Pencil className="w-4 h-4" /> My notes
      </button>

      {open && (
        <div className="fixed inset-0 z-[250]">
          <div className="absolute inset-0 bg-black/40" onClick={() => setOpen(false)} />
          <div className="absolute right-0 top-0 bottom-0 w-full sm:w-[400px] bg-white shadow-2xl flex flex-col">
            <div className="flex items-center justify-between px-5 py-4 border-b border-[#E7E5E4]">
              <div className="min-w-0">
                <div className="font-display font-bold">My notes</div>
                <div className="text-xs text-[#78716C] truncate">
                  {saved ? "Saved on this device" : "Saving..."} · {title}
                </div>
              </div>
              <button onClick={() => setOpen(false)} aria-label="Close" className="w-9 h-9 rounded-full hover:bg-[#F5F5F4] flex items-center justify-center">
                <X className="w-5 h-5" />
              </button>
            </div>
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Write anything you want to remember from this chapter..."
              className="flex-1 w-full p-5 text-[15px] leading-relaxed outline-none resize-none"
            />
            <div className="px-5 py-3 border-t border-[#E7E5E4]">
              <button
                onClick={download}
                disabled={!text}
                className="flex items-center gap-2 text-sm font-semibold bg-[#FDE68A] hover:bg-[#F5B400] disabled:opacity-50 rounded-full px-4 py-2"
              >
                <Download className="w-4 h-4" /> Download my notes
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
