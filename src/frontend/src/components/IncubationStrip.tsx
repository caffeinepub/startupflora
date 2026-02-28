const incubators = [
  "IIT Delhi IIC",
  "IIM Bangalore",
  "NSRCEL",
  "CIIE.CO",
  "IIMA CIIE",
  "Atal Innovation Mission",
  "Startup India Hub",
  "SIDBI iCreate",
  "T-Hub Hyderabad",
  "NASSCOM 10000 Startups",
  "Zone Startups India",
  "Villgro",
];

function IncubatorBadge({ name }: { name: string }) {
  return (
    <div
      className="flex-shrink-0 flex items-center justify-center px-5 py-2.5 rounded-xl font-semibold text-sm whitespace-nowrap transition-all duration-300"
      style={{
        backgroundColor: "#FFFFFF",
        color: "#4A4A4A",
        border: "1.5px solid #E0E0E0",
        margin: "0 8px",
      }}
    >
      {name}
    </div>
  );
}

export function IncubationStrip() {
  return (
    <section
      id="incubation"
      style={{ backgroundColor: "#FFFFFF", padding: "80px 0" }}
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center mb-10">
        <p className="text-lg font-medium mb-2" style={{ color: "#4A4A4A" }}>
          We have the
        </p>
        <h2
          className="font-display font-extrabold text-2xl md:text-3xl lg:text-4xl mb-4"
          style={{ color: "#1A1A1A", maxWidth: 640, margin: "0 auto 12px" }}
        >
          Strongest network of Incubation Centres in India
        </h2>
        <p className="text-sm md:text-base mb-5" style={{ color: "#4A4A4A" }}>
          Providing guidance across the nation.
        </p>
        <a
          href="#contact"
          className="inline-flex items-center gap-1 font-semibold text-sm no-underline transition-opacity duration-200 hover:opacity-70"
          style={{ color: "#1A5C2A", borderBottom: "1px solid #1A5C2A" }}
        >
          Share Your Business plan today →
        </a>
      </div>

      {/* Logo Marquee Strip */}
      <div
        className="w-full overflow-hidden py-5"
        style={{
          backgroundColor: "#F5F5F5",
          borderTop: "1px solid #E8E8E8",
          borderBottom: "1px solid #E8E8E8",
        }}
      >
        <div className="flex items-center h-full">
          <div className="marquee-track-fast">
            {incubators.map((name) => (
              <IncubatorBadge key={`a-${name}`} name={name} />
            ))}
            {incubators.map((name) => (
              <IncubatorBadge key={`b-${name}`} name={name} />
            ))}
            <span
              className="flex-shrink-0 flex items-center px-5 text-sm italic font-medium"
              style={{ color: "#888" }}
            >
              and 100+ more
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
