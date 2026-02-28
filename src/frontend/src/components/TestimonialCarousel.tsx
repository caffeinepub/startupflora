import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

const testimonials = [
  {
    quote:
      "StartupFlora helped us get DPIIT recognition in just 5 days! Highly professional team and transparent process throughout.",
    name: "Rahul Sharma",
    role: "Founder, TechVenture",
    initials: "RS",
    color: "#1A5C2A",
  },
  {
    quote:
      "Got our GST registration done in 2 days. Amazing service and 100% visible process. Will definitely recommend to others.",
    name: "Priya Mehta",
    role: "Co-founder, GreenLeaf",
    initials: "PM",
    color: "#2E8B3A",
  },
  {
    quote:
      "The funding guidance was invaluable. We secured seed funding through their network within 3 months. Game-changer!",
    name: "Arjun Patel",
    role: "CEO, FinnovateTech",
    initials: "AP",
    color: "#145222",
  },
  {
    quote:
      "MSME registration and ISO certification both done seamlessly. The team was professional and responsive. 100% recommend!",
    name: "Sneha Gupta",
    role: "Director, ManufacturePlus",
    initials: "SG",
    color: "#3A7D3A",
  },
  {
    quote:
      "Best consultancy in India, no question. Their expert team guided us through every single step of the registration process.",
    name: "Vikram Singh",
    role: "Founder, AgriTech India",
    initials: "VS",
    color: "#1A5C2A",
  },
  {
    quote:
      "Got our Startup India certificate within 7 days as promised! Great team, great results, great communication.",
    name: "Anita Verma",
    role: "CEO, EduStartup",
    initials: "AV",
    color: "#2E8B3A",
  },
];

const STARS = [1, 2, 3, 4, 5];

function TestimonialCard({
  quote,
  name,
  role,
  initials,
  color,
}: (typeof testimonials)[0]) {
  return (
    <div
      className="flex-shrink-0 rounded-2xl p-6 flex flex-col gap-4"
      style={{
        width: 320,
        backgroundColor: "#FFFFFF",
        boxShadow: "0 2px 16px rgba(0,0,0,0.07)",
        border: "1px solid #E8E8E8",
      }}
    >
      {/* Stars */}
      <div className="flex gap-0.5" aria-label="5 star rating">
        {STARS.map((n) => (
          <Star
            key={n}
            size={14}
            fill="#F59E0B"
            stroke="none"
            aria-hidden="true"
          />
        ))}
      </div>

      {/* Quote */}
      <p
        className="text-sm leading-relaxed flex-1"
        style={{ color: "#3a3a3a" }}
      >
        &ldquo;{quote}&rdquo;
      </p>

      {/* Author */}
      <div className="flex items-center gap-3">
        <div
          className="flex items-center justify-center rounded-full font-bold text-white text-sm flex-shrink-0"
          style={{ width: 40, height: 40, backgroundColor: color }}
        >
          {initials}
        </div>
        <div>
          <p className="font-bold text-sm" style={{ color: "#1A1A1A" }}>
            {name}
          </p>
          <p className="text-xs" style={{ color: "#4A4A4A" }}>
            {role}
          </p>
        </div>
      </div>
    </div>
  );
}

export function TestimonialCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const total = testimonials.length;

  const next = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % total);
  }, [total]);

  const prev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  useEffect(() => {
    if (isPaused) return;
    timerRef.current = setInterval(next, 4000);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPaused, next]);

  const visibleCount = 3;

  return (
    <section
      id="testimonials"
      style={{ backgroundColor: "#F5F5F5", padding: "60px 0" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <h2
          className="font-display font-extrabold text-2xl md:text-3xl mb-8 text-center"
          style={{ color: "#1A1A1A" }}
        >
          What our clients say
        </h2>

        <div
          className="relative"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          aria-label="Testimonials carousel"
        >
          {/* Arrow buttons */}
          <button
            type="button"
            onClick={prev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 flex items-center justify-center rounded-full bg-white shadow-md transition-shadow duration-200 hover:shadow-lg"
            style={{ width: 40, height: 40, border: "1px solid #E0E0E0" }}
            aria-label="Previous testimonial"
          >
            <ChevronLeft size={18} style={{ color: "#1A5C2A" }} />
          </button>
          <button
            type="button"
            onClick={next}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 flex items-center justify-center rounded-full bg-white shadow-md transition-shadow duration-200 hover:shadow-lg"
            style={{ width: 40, height: 40, border: "1px solid #E0E0E0" }}
            aria-label="Next testimonial"
          >
            <ChevronRight size={18} style={{ color: "#1A5C2A" }} />
          </button>

          {/* Cards container */}
          <div className="overflow-hidden">
            <div
              className="flex gap-5 transition-transform duration-500 ease-in-out"
              style={{
                transform: `translateX(calc(-${currentIndex * 340}px))`,
              }}
            >
              {testimonials.map((t) => (
                <TestimonialCard key={`a-${t.name}`} {...t} />
              ))}
              {testimonials.map((t) => (
                <TestimonialCard key={`b-${t.name}`} {...t} />
              ))}
            </div>
          </div>

          {/* Dot indicators */}
          <div
            className="flex items-center justify-center gap-2 mt-6"
            role="tablist"
            aria-label="Testimonial indicators"
          >
            {testimonials.map((t, i) => (
              <button
                type="button"
                key={t.name}
                role="tab"
                aria-selected={i === currentIndex}
                aria-label={`Go to testimonial ${i + 1}`}
                onClick={() => setCurrentIndex(i)}
                className="rounded-full transition-all duration-300"
                style={{
                  width: i === currentIndex ? 24 : 8,
                  height: 8,
                  backgroundColor: i === currentIndex ? "#1A5C2A" : "#C0C0C0",
                  border: "none",
                  cursor: "pointer",
                  padding: 0,
                }}
              />
            ))}
          </div>
        </div>

        <p className="text-center text-xs mt-4" style={{ color: "#999" }}>
          Showing {visibleCount} of {total} testimonials
        </p>
      </div>
    </section>
  );
}
