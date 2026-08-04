import { useEffect, useRef, useState } from "react";
import HTMLFlipBook from "react-pageflip";
import * as pdfjsLib from "pdfjs-dist/legacy/build/pdf";
import { ZoomIn, ZoomOut, Search } from "lucide-react";

pdfjsLib.GlobalWorkerOptions.workerSrc = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";

export default function PdfFlipBook({ pdfUrl }) {
  const [pages, setPages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [lensOn, setLensOn] = useState(false);
  const bookRef = useRef();

  useEffect(() => {
    let cancelled = false;

    async function loadPdf() {
      try {
        const loadingTask = pdfjsLib.getDocument(pdfUrl);
        const pdf = await loadingTask.promise;
        const rendered = [];

        for (let i = 1; i <= pdf.numPages; i++) {
          const page = await pdf.getPage(i);
          const viewport = page.getViewport({ scale: 1.5 });
          const canvas = document.createElement("canvas");
          canvas.width = viewport.width;
          canvas.height = viewport.height;
          const ctx = canvas.getContext("2d");
          await page.render({ canvasContext: ctx, viewport }).promise;
          rendered.push(canvas.toDataURL());
        }

        if (!cancelled) {
          setPages(rendered);
          setLoading(false);
        }
      } catch (e) {
        if (!cancelled) {
          setError(true);
          setLoading(false);
        }
      }
    }

    loadPdf();
    return () => { cancelled = true; };
  }, [pdfUrl]);

  if (loading) {
    return <div className="flex items-center justify-center h-[60vh] text-sm text-[#78716C]">Loading pages...</div>;
  }

  if (error || pages.length === 0) {
    return <div className="flex items-center justify-center h-[60vh] text-sm text-[#78716C]">Couldn't load this document.</div>;
  }

  return (
    <div className="flex flex-col items-center">
      {/* Controls */}
      <div className="flex items-center gap-2 mb-3">
        <button
          onClick={() => setZoom((z) => Math.max(0.6, z - 0.2))}
          className="flex items-center gap-1 text-xs font-semibold bg-white border border-[#E7E5E4] rounded-full px-3 py-1.5 hover:border-[#7B1E1E]"
        >
          <ZoomOut className="w-3.5 h-3.5" /> Zoom out
        </button>
        <span className="text-xs font-mono-em text-[#78716C] w-12 text-center">{Math.round(zoom * 100)}%</span>
        <button
          onClick={() => setZoom((z) => Math.min(2, z + 0.2))}
          className="flex items-center gap-1 text-xs font-semibold bg-white border border-[#E7E5E4] rounded-full px-3 py-1.5 hover:border-[#7B1E1E]"
        >
          <ZoomIn className="w-3.5 h-3.5" /> Zoom in
        </button>
        <button
          onClick={() => setLensOn((v) => !v)}
          className={`flex items-center gap-1 text-xs font-semibold rounded-full px-3 py-1.5 border ${
            lensOn ? "bg-[#7B1E1E] text-white border-[#7B1E1E]" : "bg-white border-[#E7E5E4] hover:border-[#7B1E1E]"
          }`}
        >
          <Search className="w-3.5 h-3.5" /> Magnifier
        </button>
      </div>

      <div style={{ transform: `scale(${zoom})`, transition: "transform 0.2s", transformOrigin: "top center" }}>
        <HTMLFlipBook
          width={480}
          height={640}
          size="stretch"
          minWidth={280}
          maxWidth={700}
          minHeight={400}
          maxHeight={900}
          showCover={false}
          ref={bookRef}
          className="mx-auto"
        >
          {pages.map((src, i) => (
            <div key={i} className="bg-white flex items-center justify-center border border-[#E7E5E4]">
              <MagnifiedImage src={src} pageIndex={i} lensOn={lensOn} />
            </div>
          ))}
        </HTMLFlipBook>
      </div>

      <div className="flex items-center gap-4 mt-4">
        <button onClick={() => bookRef.current.pageFlip().flipPrev()} className="text-sm font-semibold text-[#7B1E1E]">
          ← Prev
        </button>
        <span className="text-xs font-mono-em text-[#78716C]">{pages.length} pages</span>
        <button onClick={() => bookRef.current.pageFlip().flipNext()} className="text-sm font-semibold text-[#7B1E1E]">
          Next →
        </button>
      </div>
    </div>
  );
}

// Hover-lens magnifier — shows a zoomed circle following the cursor when active
function MagnifiedImage({ src, lensOn }) {
  const [lensPos, setLensPos] = useState(null);
  const imgRef = useRef();

  const handleMouseMove = (e) => {
    if (!lensOn || !imgRef.current) return;
    const rect = imgRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setLensPos({ x, y, rectWidth: rect.width, rectHeight: rect.height });
  };

  return (
    <div
      className="relative w-full h-full"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setLensPos(null)}
      style={{ cursor: lensOn ? "crosshair" : "default" }}
    >
      <img ref={imgRef} src={src} alt="Page" className="w-full h-full object-contain" />
      {lensOn && lensPos && (
        <div
          className="absolute pointer-events-none rounded-full border-4 border-[#7B1E1E] shadow-xl"
          style={{
            width: 180,
            height: 180,
            left: lensPos.x - 90,
            top: lensPos.y - 90,
            backgroundImage: `url(${src})`,
            backgroundSize: `${lensPos.rectWidth * 2.5}px ${lensPos.rectHeight * 2.5}px`,
            backgroundPosition: `-${lensPos.x * 2.5 - 90}px -${lensPos.y * 2.5 - 90}px`,
            backgroundRepeat: "no-repeat",
          }}
        />
      )}
    </div>
  );
}
