import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "@/lib/api";
import SectionHeader from "@/components/SectionHeader";

export default function PremiumBooks() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/resources/premium-books").then((r) => {
      setBooks(r.data || []);
      setLoading(false);
    });
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <SectionHeader number="01" eyebrow="PREMIUM" title="Handwritten notes, from Ayush." />
      {loading ? (
        <div className="text-[#78716C] text-sm">Loading...</div>
      ) : books.length === 0 ? (
        <div className="bg-white rounded-[20px] border border-[#E7E5E4] p-10 text-center text-[#78716C]">
          No premium books available yet.
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {books.map((b) => (
            <Link
              key={b.id}
              to={`/doc/${b.id}?source=premium-books&back=/premium-books`}
              className="group bg-white rounded-[20px] border border-[#E7E5E4] overflow-hidden hover:-translate-y-1 transition-transform bento-shadow bento-shadow-hover"
            >
              <div className="aspect-[3/4]">
                <img src={b.cover} alt={b.title} className="w-full h-full object-cover" />
              </div>
              <div className="p-4">
                <div className="text-[10px] uppercase tracking-[0.15em] font-mono-em text-[#78716C] mb-1">
                  Class {b.class_level} · {b.subject}
                </div>
                <div className="font-display font-semibold text-sm leading-snug">{b.title}</div>
                <div className="text-xs text-[#78716C] mt-1">{b.author}</div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
