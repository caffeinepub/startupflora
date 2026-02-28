const avatarData = [
  { initials: "RK", bg: "#1A5C2A" },
  { initials: "PM", bg: "#2E8B3A" },
  { initials: "AS", bg: "#A8D600" },
  { initials: "VT", bg: "#145222" },
  { initials: "SN", bg: "#3A7D3A" },
];

function GoogleGLogo() {
  return (
    <div
      className="flex items-center justify-center rounded-full font-extrabold text-white text-base flex-shrink-0"
      style={{
        width: 36,
        height: 36,
        background:
          "linear-gradient(135deg, #4285F4 0%, #EA4335 40%, #FBBC05 70%, #34A853 100%)",
      }}
      aria-label="Google"
    >
      G
    </div>
  );
}

export function SocialProof() {
  return (
    <section
      id="social-proof"
      className="w-full"
      style={{ backgroundColor: "#FFFFFF", padding: "48px 0" }}
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-12">
          {/* Group 1: Trusted by */}
          <div className="flex flex-col items-center gap-3 flex-1 min-w-0">
            {/* Avatar stack */}
            <div className="flex items-center">
              {avatarData.map((a, idx) => (
                <div
                  key={a.initials}
                  className="flex items-center justify-center rounded-full font-bold text-white text-xs border-2 border-white flex-shrink-0"
                  style={{
                    width: 34,
                    height: 34,
                    backgroundColor: a.bg,
                    marginLeft: idx === 0 ? 0 : -10,
                    zIndex: avatarData.length - idx,
                    fontSize: 10,
                  }}
                  aria-hidden="true"
                >
                  {a.initials}
                </div>
              ))}
              <div
                className="flex items-center justify-center rounded-full font-bold text-xs border-2 border-white flex-shrink-0"
                style={{
                  width: 34,
                  height: 34,
                  backgroundColor: "#F0F7F1",
                  color: "#1A5C2A",
                  marginLeft: -10,
                  fontSize: 9,
                }}
              >
                +5000
              </div>
            </div>
            <div className="text-center">
              <p className="text-xs font-medium" style={{ color: "#4A4A4A" }}>
                Trusted by
              </p>
              <p
                className="font-display font-extrabold text-lg"
                style={{ color: "#1A1A1A" }}
              >
                10,000+ Businesses
              </p>
            </div>
          </div>

          {/* Vertical divider */}
          <div
            className="hidden md:block flex-shrink-0"
            style={{ width: 1, height: 64, backgroundColor: "#E0E0E0" }}
            aria-hidden="true"
          />

          {/* Group 2: Google Rating */}
          <div className="flex flex-col items-center gap-3 flex-1 min-w-0">
            <GoogleGLogo />
            <div className="flex gap-0.5" aria-label="5 star rating">
              {"★★★★★".split("").map((star, idx) => (
                <span
                  // biome-ignore lint/suspicious/noArrayIndexKey: static stars array
                  key={idx}
                  className="text-lg"
                  style={{ color: "#F59E0B" }}
                  aria-hidden="true"
                >
                  {star}
                </span>
              ))}
            </div>
            <div className="text-center">
              <p
                className="font-display font-extrabold text-lg"
                style={{ color: "#1A1A1A" }}
              >
                5.0
              </p>
              <p className="text-xs font-medium" style={{ color: "#4A4A4A" }}>
                Google Reviews
              </p>
            </div>
          </div>

          {/* Vertical divider */}
          <div
            className="hidden md:block flex-shrink-0"
            style={{ width: 1, height: 64, backgroundColor: "#E0E0E0" }}
            aria-hidden="true"
          />

          {/* Group 3: Satisfaction Score */}
          <div className="flex flex-col items-center gap-2 flex-1 min-w-0">
            <p
              className="font-display font-extrabold"
              style={{ fontSize: "3rem", color: "#1A5C2A", lineHeight: 1 }}
            >
              94%
            </p>
            <p className="text-sm font-semibold" style={{ color: "#4A4A4A" }}>
              Satisfaction Score
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
