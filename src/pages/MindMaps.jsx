import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import SectionHeader from "@/components/SectionHeader";

export default function MindMaps() {
  const [maps, setMaps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [active, setActive] = useState(null);

  useEffect(() => {
    api
      .get("/resources/mind-maps")
      .then((r) => setMaps(r.data || []))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <SectionHeader
        number="03"
        eyebrow="VISUAL REVISION"
        title="See the whole chapter at a glance."
      />

      {loading ? (
        <div className="text-[#78716C] text-sm">Loading...</div>
      ) : maps.length === 0 ? (
        <div className="bg-white rounded-[20px] border border-[#E7E5E4] p-10 text-center text-[#78716C]">
          No mind maps available yet.
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-5">
          {maps.map((m) => (
            <button
              key={m.id}
              onClick={() => setActive(m)}
              className="group bg-white rounded-[20px] border border-[#E7E5E4] overflow-hidden hover:-translate-y-1 transition-transform bento-shadow bento-shadow-hover text-left"
            >
              <div className="aspect-[4/3] bg-[#FAF9F6]">
                <img src={m.image_url} alt={m.title} className="w-full h-full object-cover" />
              </div>
              <div className="p-4">
                <div className="text-[10px] uppercase tracking-[0.15em] font-mono-em text-[#78716C] mb-1">
                  Class {m.class_level} · {m.subject}
                </div>
                <div className="font-display font-semibold text-sm leading-snug">{m.title}</div>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Fullscreen viewer */}
      {active && (
        <div
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-6"
          onClick={() => setActive(null)}
        >
          <div className="bg-white rounded-[20px] p-4 max-w-3xl w-full max-h-[85vh] overflow-auto" onClick={(e) => e.stopPropagation()}>
            <img src={active.image_url} alt={active.title} className="w-full h-auto rounded-xl" />
            <div className="mt-3 font-display font-semibold">{active.title}</div>
            <button
              onClick={() => setActive(null)}
              className="mt-4 text-sm font-semibold text-[#7B1E1E]"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
