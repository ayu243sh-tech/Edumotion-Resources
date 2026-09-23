import { useEffect, useState } from "react";
import { useParams, useSearchParams, Link } from "react-router-dom";
import { api } from "@/lib/api";
import { ExternalLink } from "lucide-react";
import PdfFlipBook from "@/components/PdfFlipBook";

export default function DocReader() {
  const { docId } = useParams();
  const [searchParams] = useSearchParams();
  const source = searchParams.get("source") || "premium-books";
  const backLink = searchParams.get("back") || "/";
  const [doc, setDoc] = useState(null);

  useEffect(() => {
    api.get(`/resources/${source}/${docId}`)
      .then((r) => setDoc(r.data))
      .catch(() => setDoc(null));
  }, [source, docId]);

  if (!doc) return null;

  const openExternally = (url) => {
    window.open(url, "_blank", "noopener");
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-8">
      <Link to={backLink} className="text-sm text-[#78716C] hover:text-[#7B1E1E]">← Back</Link>
      <div className="mt-4 mb-4">
        <div className="text-xs uppercase tracking-[0.15em] font-mono-em text-[#78716C]">
          {doc.subject && `Class ${doc.class_level} · ${doc.subject}`}
        </div>
        <h1 className="font-display text-2xl font-bold mt-1">{doc.title}</h1>
      </div>
      <div className="flex items-center justify-between bg-white rounded-[20px] border border-[#E7E5E4] p-4 mb-4">
        <span className="text-sm text-[#78716C]">
          {doc.year ? `Year: ${doc.year}` : doc.author || ""}
        </span>
        <div className="flex gap-2">
          {doc.marking_scheme_url && (
            <button
              onClick={() => openExternally(doc.marking_scheme_url)}
              className="text-xs bg-[#FDE68A] hover:bg-[#F5B400] text-[#292524] rounded-full px-3 py-1.5 font-semibold flex items-center gap-1"
            >
              <ExternalLink className="w-3 h-3" /> Marking Scheme
            </button>
          )}
          <button
            onClick={() => openExternally(doc.pdf_url)}
            className="text-xs bg-[#F5B400] hover:bg-[#D99E00] text-[#292524] rounded-full px-3 py-1.5 font-semibold flex items-center gap-1"
          >
            <ExternalLink className="w-3 h-3" /> Open in new tab
          </button>
        </div>
      </div>
      <div className="bg-white rounded-[20px] border border-[#E7E5E4] p-2 sm:p-4">
  <PdfFlipBook pdfUrl={doc.pdf_url} />
      </div>
    </div>
  );
}
