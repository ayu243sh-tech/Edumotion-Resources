export default function SectionHeader({ number, eyebrow, title, action }) {
  return (
    <div className="flex items-end justify-between mb-6 flex-wrap gap-3">
      <div>
        <div className="text-xs font-mono-em tracking-[0.15em] text-[#78716C] mb-2">
          {number} — {eyebrow}
        </div>
        <h2 className="font-display text-3xl md:text-4xl font-bold text-[#292524]">
          {title}
        </h2>
      </div>
      {action}
    </div>
  );
}
