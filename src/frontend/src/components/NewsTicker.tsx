export function NewsTicker() {
  const tickerText =
    "⭐ Rank 1 Startup Consultancy in India   |   10,000+ Happy Clients   |   📞 Call Us: 1800-571-0809   |   Now Serving Globally   |   5+ Global Offices   |   4.5 Google Rating   ";

  return (
    <div
      className="w-full overflow-hidden"
      style={{ height: 36, backgroundColor: "#1A5C2A", zIndex: 100 }}
      aria-label="News ticker"
    >
      <div className="flex items-center h-full">
        <div className="marquee-track">
          {(["a", "b"] as const).map((key) => (
            <span
              key={key}
              className="text-white text-xs font-medium whitespace-nowrap px-4"
              style={{ letterSpacing: "0.02em" }}
            >
              {tickerText}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
