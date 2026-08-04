import { useEffect, useRef, useState } from "react";
import HTMLFlipBook from "react-pageflip";
import * as pdfjsLib from "pdfjs-dist";

pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.mjs`;

export default function PdfFlipBook({ pdfUrl }) {
  const [pages, setPages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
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
    return () => {
      cancelled = true;
    };
  }, [pdfUrl]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-[60vh] text-sm text-[#78716C]">
        Loading pages...
      </div>
    );
  }

  if (error || pages.length === 0) {
    return (
      <div className="flex items-center justify-center h-[60vh] text-sm text-[#78716C]">
        Couldn't load this document.
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center">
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
            <img src={src} alt={`Page ${i + 1}`} className="w-full h-full object-contain" />
          </div>
        ))}
      </HTMLFlipBook>

      <div className="flex items-center gap-4 mt-4">
        <button
          onClick={() => bookRef.current.pageFlip().flipPrev()}
          className="text-sm font-semibold text-[#7B1E1E]"
        >
          ← Prev
        </button>
        <span className="text-xs font-mono-em text-[#78716C]">{pages.length} pages</span>
        <button
          onClick={() => bookRef.current.pageFlip().flipNext()}
          className="text-sm font-semibold text-[#7B1E1E]"
        >
          Next →
        </button>
      </div>
    </div>
  );
}v
