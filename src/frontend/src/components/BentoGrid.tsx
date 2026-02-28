import {
  ArrowRight,
  Award,
  Calculator,
  IndianRupee,
  Leaf,
  TrendingUp,
} from "lucide-react";
import { useEffect, useRef } from "react";
import { StatCounter } from "./StatCounter";

// Circular progress SVG ring
function CircularProgress({ percentage }: { percentage: number }) {
  const r = 42;
  const circ = 2 * Math.PI * r;
  const progress = (percentage / 100) * circ;

  return (
    <div
      className="relative inline-flex items-center justify-center"
      style={{ width: 96, height: 96 }}
    >
      <svg
        width="96"
        height="96"
        viewBox="0 0 96 96"
        fill="none"
        aria-label={`${percentage}% satisfaction`}
        role="img"
      >
        <title>{percentage}% satisfaction</title>
        <circle cx="48" cy="48" r={r} stroke="#E0E0E0" strokeWidth="6" />
        <circle
          cx="48"
          cy="48"
          r={r}
          stroke="#1A5C2A"
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={`${progress} ${circ}`}
          strokeDashoffset={0}
          transform="rotate(-90 48 48)"
        />
      </svg>
      <span
        className="absolute font-display font-extrabold text-xl"
        style={{ color: "#1A5C2A" }}
      >
        {percentage}%
      </span>
    </div>
  );
}

// Step process component
function StepProcess() {
  const steps = [
    { num: 1, label: "Registration" },
    { num: 2, label: "Certification" },
    { num: 3, label: "Funding" },
    { num: 4, label: "Marketing" },
    { num: 5, label: "Compliances" },
  ];

  return (
    <div className="flex items-start justify-between w-full mt-3 relative">
      {/* Dotted connecting line */}
      <div
        className="absolute top-5 left-5 right-5"
        style={{
          height: 2,
          borderTop: "2px dashed #A8D600",
          zIndex: 0,
        }}
        aria-hidden="true"
      />
      {steps.map((step) => (
        <div
          key={step.num}
          className="flex flex-col items-center gap-2 relative z-10"
          style={{ flex: 1 }}
        >
          <div
            className="flex items-center justify-center rounded-full font-display font-extrabold text-white text-sm"
            style={{
              width: 40,
              height: 40,
              backgroundColor: "#1A5C2A",
              flexShrink: 0,
            }}
          >
            {step.num}
          </div>
          <span
            className="text-xs font-semibold text-center leading-tight"
            style={{ color: "#1A5C2A" }}
          >
            {step.label}
          </span>
        </div>
      ))}
    </div>
  );
}

// Scroll-reveal wrapper
function RevealCard({
  children,
  delay = 0,
  className = "",
  style = {},
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  style?: React.CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setTimeout(() => {
            el.classList.add("revealed");
          }, delay);
          observer.disconnect();
        }
      },
      { threshold: 0.1 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [delay]);

  return (
    <div ref={ref} className={`scroll-reveal ${className}`} style={style}>
      {children}
    </div>
  );
}

export function BentoGrid() {
  return (
    <section
      id="bento"
      className="w-full px-4 sm:px-6 lg:px-10"
      style={{ padding: "80px 40px", backgroundColor: "#FFFFFF" }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Section label */}
        <p
          className="text-xs font-bold uppercase tracking-widest mb-3"
          style={{ color: "#1A5C2A", letterSpacing: "0.18em" }}
        >
          Growth with Flora
        </p>
        <h2
          className="font-display font-extrabold text-3xl md:text-4xl mb-10"
          style={{ color: "#1A1A1A" }}
        >
          Numbers that speak for us
        </h2>

        {/* 4-column grid */}
        <div
          className="grid gap-4"
          style={{
            gridTemplateColumns: "repeat(4, 1fr)",
            gridAutoRows: "auto",
          }}
        >
          {/* Card A — 2col, green bg, stat counter */}
          <RevealCard
            delay={0}
            className="rounded-2xl p-7 flex flex-col justify-between"
            style={{
              gridColumn: "span 2",
              backgroundColor: "#1A5C2A",
              boxShadow: "0 2px 12px rgba(26,92,42,0.12)",
              minHeight: 180,
            }}
          >
            <div>
              <p className="text-sm font-medium text-white opacity-80 mb-1">
                Served
              </p>
              <p
                className="font-display font-extrabold leading-none"
                style={{
                  fontSize: "clamp(2.5rem, 5vw, 3.5rem)",
                  color: "#A8D600",
                }}
              >
                <StatCounter end={10000} suffix="+" />
              </p>
              <p className="text-lg font-semibold text-white mt-1">Startups</p>
            </div>
            <div className="flex justify-end">
              <Leaf size={28} className="opacity-30" color="white" />
            </div>
          </RevealCard>

          {/* Card B — lime bg, tax calculator */}
          <RevealCard
            delay={100}
            className="rounded-2xl p-6 flex flex-col justify-between cursor-pointer transition-all duration-200"
            style={{
              backgroundColor: "#A8D600",
              boxShadow: "0 2px 12px rgba(168,214,0,0.2)",
              minHeight: 180,
            }}
          >
            <Calculator size={32} style={{ color: "#1A5C2A" }} />
            <div>
              <p
                className="font-display font-extrabold text-lg leading-tight"
                style={{ color: "#1A5C2A" }}
              >
                CALCULATE YOUR TAXES.
              </p>
              <p
                className="text-sm font-semibold mt-1"
                style={{ color: "#2E5C00" }}
              >
                Save up to 100%
              </p>
            </div>
          </RevealCard>

          {/* Card C — white, row-span-2, Startup India */}
          <RevealCard
            delay={200}
            className="rounded-2xl p-6 flex flex-col justify-between"
            style={{
              gridRow: "span 2",
              backgroundColor: "#FFFFFF",
              border: "1px solid #E0E0E0",
              boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
            }}
          >
            <div>
              <div
                className="flex items-center justify-center rounded-xl mb-4"
                style={{ width: 52, height: 52, backgroundColor: "#F0F7F1" }}
              >
                <Award size={28} style={{ color: "#1A5C2A" }} />
              </div>
              <p
                className="font-display font-extrabold leading-none mb-1"
                style={{ fontSize: "2.5rem", color: "#1A5C2A" }}
              >
                <StatCounter end={5000} suffix="+" />
              </p>
              <p
                className="text-sm font-medium mt-1"
                style={{ color: "#4A4A4A" }}
              >
                startups got
              </p>
              <p
                className="font-display font-bold text-base mt-1"
                style={{ color: "#1A1A1A" }}
              >
                Startup India Certificate
              </p>
            </div>
            <span
              className="inline-block text-xs font-bold rounded-full px-3 py-1 mt-4"
              style={{
                backgroundColor: "#F0F7F1",
                color: "#1A5C2A",
              }}
            >
              within 7 days
            </span>
          </RevealCard>

          {/* Card D — light green, step process */}
          <RevealCard
            delay={300}
            className="rounded-2xl p-6"
            style={{
              gridColumn: "span 2",
              backgroundColor: "#F0F7F1",
              boxShadow: "0 2px 12px rgba(26,92,42,0.05)",
              minHeight: 180,
            }}
          >
            <p
              className="font-display font-bold text-base mb-2"
              style={{ color: "#1A1A1A" }}
            >
              Grow with Flora in few steps
            </p>
            <StepProcess />
          </RevealCard>

          {/* Card E — white, rupee/crores */}
          <RevealCard
            delay={400}
            className="rounded-2xl p-6 flex flex-col justify-between"
            style={{
              backgroundColor: "#FFFFFF",
              border: "1px solid #E0E0E0",
              boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
              minHeight: 160,
            }}
          >
            <IndianRupee size={28} style={{ color: "#1A5C2A" }} />
            <div>
              <p
                className="font-display font-extrabold text-2xl leading-tight"
                style={{ color: "#1A5C2A" }}
              >
                <StatCounter end={100} suffix="+ Crores" />
              </p>
              <p
                className="text-sm font-medium mt-1"
                style={{ color: "#4A4A4A" }}
              >
                disbursed to
              </p>
              <p
                className="font-display font-bold text-sm mt-0.5"
                style={{ color: "#1A1A1A" }}
              >
                1000+ businesses
              </p>
            </div>
          </RevealCard>

          {/* Card F — white, circular ring */}
          <RevealCard
            delay={500}
            className="rounded-2xl p-6 flex flex-col items-center justify-center gap-3"
            style={{
              backgroundColor: "#FFFFFF",
              border: "1px solid #E0E0E0",
              boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
              minHeight: 160,
            }}
          >
            <CircularProgress percentage={94} />
            <p
              className="text-sm font-semibold text-center"
              style={{ color: "#4A4A4A" }}
            >
              Satisfaction Score
            </p>
          </RevealCard>

          {/* Card G — green gradient, tax holiday */}
          <RevealCard
            delay={600}
            className="rounded-2xl p-6 flex flex-col justify-between"
            style={{
              background: "linear-gradient(135deg, #1A5C2A 0%, #2E8B3A 100%)",
              boxShadow: "0 2px 12px rgba(26,92,42,0.15)",
              minHeight: 160,
            }}
          >
            <TrendingUp size={28} color="white" className="opacity-90" />
            <div>
              <p
                className="font-display font-extrabold text-3xl leading-tight"
                style={{ color: "#A8D600" }}
              >
                <StatCounter end={500} suffix="+" />
              </p>
              <p className="text-sm text-white opacity-80 mt-1">
                Businesses got
              </p>
              <p className="font-bold text-sm text-white mt-0.5">
                Tax Holiday for 3 Years
              </p>
            </div>
          </RevealCard>

          {/* Card H — white, funding guide book */}
          <RevealCard
            delay={700}
            className="rounded-2xl p-5 flex flex-col justify-between cursor-pointer transition-all duration-200"
            style={{
              backgroundColor: "#FFFFFF",
              border: "1px solid #E0E0E0",
              boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
              minHeight: 160,
            }}
          >
            <img
              src="/assets/generated/funding-guide-book.dim_400x520.png"
              alt="Funding Guide 2026"
              className="w-full object-cover rounded-lg mb-3"
              style={{ height: 80, objectFit: "cover" }}
            />
            <div>
              <p
                className="font-display font-extrabold text-sm leading-tight"
                style={{ color: "#1A1A1A" }}
              >
                FUNDING GUIDE
              </p>
              <div className="flex items-center justify-between mt-2">
                <span
                  className="text-xs font-bold rounded-full px-2 py-0.5"
                  style={{
                    backgroundColor: "#F0F7F1",
                    color: "#1A5C2A",
                  }}
                >
                  2026
                </span>
                <div
                  className="flex items-center justify-center rounded-full"
                  style={{
                    width: 28,
                    height: 28,
                    backgroundColor: "#1A5C2A",
                  }}
                >
                  <ArrowRight size={14} color="white" />
                </div>
              </div>
            </div>
          </RevealCard>
        </div>
      </div>
    </section>
  );
}
