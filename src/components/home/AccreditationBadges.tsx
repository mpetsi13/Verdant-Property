const BADGES = [
  "ARLA Propertymark",
  "NAEA",
  "The Property Ombudsman",
];

export default function AccreditationBadges() {
  return (
    <div className="mt-6 flex flex-wrap gap-2">
      {BADGES.map((badge) => (
        <span
          key={badge}
          className="border border-white/10 px-3 py-1.5 text-[10px] uppercase tracking-widest text-white/50"
        >
          {badge}
        </span>
      ))}
    </div>
  );
}
