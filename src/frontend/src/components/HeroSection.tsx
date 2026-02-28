export function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden flex items-center justify-center"
      style={{ minHeight: "100vh", backgroundColor: "#FFFFFF" }}
    >
      {/* Botanical corner images */}
      <img
        src="/assets/generated/botanical-top-left-transparent.dim_400x400.png"
        alt=""
        aria-hidden="true"
        className="botanical pointer-events-none absolute"
        style={{
          top: 0,
          left: 0,
          width: 280,
          height: 280,
          opacity: 0.18,
          objectFit: "contain",
          objectPosition: "top left",
        }}
      />
      <img
        src="/assets/generated/botanical-bottom-left-transparent.dim_320x320.png"
        alt=""
        aria-hidden="true"
        className="botanical-2 pointer-events-none absolute"
        style={{
          bottom: 0,
          left: 0,
          width: 220,
          height: 220,
          opacity: 0.16,
          objectFit: "contain",
          objectPosition: "bottom left",
        }}
      />
      <img
        src="/assets/generated/botanical-top-right-transparent.dim_450x400.png"
        alt=""
        aria-hidden="true"
        className="botanical-3 pointer-events-none absolute"
        style={{
          top: 0,
          right: 0,
          width: 320,
          height: 280,
          opacity: 0.18,
          objectFit: "contain",
          objectPosition: "top right",
        }}
      />
      <img
        src="/assets/generated/botanical-bottom-right-transparent.dim_360x360.png"
        alt=""
        aria-hidden="true"
        className="botanical-4 pointer-events-none absolute"
        style={{
          bottom: 0,
          right: 0,
          width: 250,
          height: 250,
          opacity: 0.16,
          objectFit: "contain",
          objectPosition: "bottom right",
        }}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <p
          className="text-sm font-semibold uppercase tracking-widest mb-4"
          style={{ color: "#4A4A4A", letterSpacing: "0.2em" }}
        >
          GROWTH, GUIDANCE &amp; PROMISE to the
        </p>

        <h1
          className="font-display font-extrabold leading-tight mb-8"
          style={{
            fontSize: "clamp(2.5rem, 7vw, 5.5rem)",
            color: "#1A5C2A",
            lineHeight: 1.05,
          }}
        >
          Indian Business
          <br />
          Ecosystem
        </h1>

        <p
          className="text-base md:text-lg mb-10 max-w-lg mx-auto"
          style={{ color: "#4A4A4A", lineHeight: 1.7 }}
        >
          India's most trusted startup consultancy — helping 10,000+ businesses
          with registration, funding, marketing and compliance.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#contact"
            className="inline-flex items-center justify-center font-bold text-white transition-all duration-200 no-underline"
            style={{
              backgroundColor: "#1A5C2A",
              borderRadius: 100,
              padding: "14px 32px",
              fontSize: 16,
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.backgroundColor =
                "#145222";
              (e.currentTarget as HTMLElement).style.transform = "scale(1.03)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.backgroundColor =
                "#1A5C2A";
              (e.currentTarget as HTMLElement).style.transform = "scale(1)";
            }}
          >
            Talk to an Expert
          </a>
          <a
            href="#guide"
            className="inline-flex items-center justify-center font-bold transition-all duration-200 no-underline"
            style={{
              border: "2px solid #1A5C2A",
              color: "#1A5C2A",
              borderRadius: 100,
              padding: "14px 32px",
              fontSize: 16,
              backgroundColor: "transparent",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.backgroundColor =
                "#F0F7F1";
              (e.currentTarget as HTMLElement).style.transform = "scale(1.03)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.backgroundColor =
                "transparent";
              (e.currentTarget as HTMLElement).style.transform = "scale(1)";
            }}
          >
            Save taxes for 3 years
          </a>
        </div>

        {/* Trust badges */}
        <div className="flex flex-wrap items-center justify-center gap-6 mt-12">
          {[
            { value: "10,000+", label: "Happy Clients" },
            { value: "4.5★", label: "Google Rating" },
            { value: "5+", label: "Global Offices" },
          ].map((item) => (
            <div key={item.label} className="text-center">
              <div
                className="font-display font-extrabold text-2xl"
                style={{ color: "#1A5C2A" }}
              >
                {item.value}
              </div>
              <div className="text-xs font-medium" style={{ color: "#4A4A4A" }}>
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
