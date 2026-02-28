const stats = [
  { emoji: "👥", value: "400+", label: "EMPLOYEE POWER" },
  { emoji: "😊", value: "10,000+", label: "HAPPY CLIENTS" },
  { emoji: "✅", value: "100%", label: "VISIBLE PROCESS" },
  { emoji: "🌍", value: "5+", label: "GLOBAL OFFICES" },
  { emoji: "⭐", value: "4.5", label: "GOOGLE RATING" },
];

function StatItem({ emoji, value, label }: (typeof stats)[0]) {
  return (
    <div className="flex items-center gap-3 px-8 whitespace-nowrap">
      <span className="text-2xl" aria-hidden="true">
        {emoji}
      </span>
      <div>
        <span
          className="font-display font-extrabold text-2xl block leading-tight"
          style={{ color: "#1A5C2A" }}
        >
          {value}
        </span>
        <span
          className="text-xs font-semibold tracking-wider"
          style={{ color: "#4A4A4A" }}
        >
          {label}
        </span>
      </div>
      <div
        className="ml-8 self-stretch"
        style={{ width: 1, backgroundColor: "#E0E0E0", minHeight: 32 }}
        aria-hidden="true"
      />
    </div>
  );
}

export function StatsStrip() {
  return (
    <section
      className="w-full overflow-hidden"
      style={{
        height: 72,
        borderTop: "1px solid #E0E0E0",
        borderBottom: "1px solid #E0E0E0",
        backgroundColor: "#FFFFFF",
      }}
      aria-label="Company statistics"
    >
      <div className="flex items-center h-full">
        <div className="marquee-track">
          {stats.map((stat) => (
            <StatItem key={`a-${stat.label}`} {...stat} />
          ))}
          {stats.map((stat) => (
            <StatItem key={`b-${stat.label}`} {...stat} />
          ))}
        </div>
      </div>
    </section>
  );
}
