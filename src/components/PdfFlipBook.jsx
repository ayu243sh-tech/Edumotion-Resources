import { useEffect, useRef, useState, useLayoutEffect } from "react";
import HTMLFlipBook from "react-pageflip";
import * as pdfjsLib from "pdfjs-dist/legacy/build/pdf";

pdfjsLib.GlobalWorkerOptions.workerSrc = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";

export default function PdfFlipBook({ pdfUrl }) {
  const [pages, setPages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [size, setSize] = useState({ width: 340, height: 480 });
  const bookRef = useRef();
  const containerRef = useRef();

  useEffect(() => {
    let cancelled = false;

    async function loadPdf() {
      try {
        const loadingTask = pdfjsLib.getDocument(pdfUrl);
        const pdf = await loadingTask.promise;
        const rendered = [];
        let aspect = 1.414; // fallback A4 ratio (height/width)

        for (let i = 1; i <= pdf.numPages; i++) {
          const page = await pdf.getPage(i);
          const viewport = page.getViewport({ scale: 1.5 });
          if (i === 1) aspect = viewport.height / viewport.width;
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
          window.__pdfAspect = aspect;
          recalcSize();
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

  function recalcSize() {
    if (!containerRef.current) return;
    const aspect = window.__pdfAspect || 1.414;
    const containerWidth = containerRef.current.clientWidth;
    const maxHeight = window.innerHeight * 0.72;

    let width = containerWidth;
    let height = width * aspect;

    if (height > maxHeight) {
      height = maxHeight;
      width = height / aspect;
    }

    setSize({ width: Math.round(width), height: Math.round(height) });
  }

  useLayoutEffect(() => {
    recalcSize();
    const onResize = () => recalcSize();
    window.addEventListener("resize", onResize);
    window.addEventListener("orientationchange", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("orientationchange", onResize);
    };
  }, [pages.length]);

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
    <div ref={containerRef} className="w-full flex flex-col items-center">
      <HTMLFlipBook
        key={`${size.width}-${size.height}`}
        width={size.width}
        height={size.height}
        size="fixed"
        usePortrait={true}
        showCover={false}
        drawShadow={true}
        maxShadowOpacity={0.4}
        flippingTime={600}
        ref={bookRef}
        className="mx-auto shadow-xl"
        style={{ touchAction: "pan-y" }}
      >
        {pages.map((src, i) => (
          <div key={i} className="bg-white flex items-center justify-center overflow-hidden">
            <img src={src} alt={`Page ${i + 1}`} className="w-full h-full object-contain" />
          </div>
        ))}
      </HTMLFlipBook>

      <div className="flex items-center gap-4 mt-4">
        <button
          onClick={() => bookRef.current.pageFlip().flipPrev()}
          className="text-sm font-semibold text-[#7B1E1E] px-3 py-1.5"
        >
          ← Prev
        </button>
        <span className="text-xs font-mono-em text-[#78716C]">{pages.length} pages</span>
        <button
          onClick={() => bookRef.current.pageFlip().flipNext()}
          className="text-sm font-semibold text-[#7B1E1E] px-3 py-1.5"
        >
          Next →
        </button>
      </div>
    </div>
  );
}
