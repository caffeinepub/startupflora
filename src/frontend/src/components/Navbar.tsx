import { Leaf, Menu, Phone, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Business Suchna", href: "#business" },
  { label: "Services", href: "#services" },
  { label: "Success Stories", href: "#testimonials" },
  { label: "Contact Us", href: "#contact" },
];

function handleCtaBtnEnter(e: React.MouseEvent<HTMLAnchorElement>) {
  e.currentTarget.style.backgroundColor = "#145222";
  e.currentTarget.style.transform = "scale(1.03)";
}
function handleCtaBtnLeave(e: React.MouseEvent<HTMLAnchorElement>) {
  e.currentTarget.style.backgroundColor = "#1A5C2A";
  e.currentTarget.style.transform = "scale(1)";
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("Home");
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const closeMobile = () => setMobileOpen(false);

  return (
    <>
      <nav
        className="sticky top-0 w-full bg-white z-50 transition-shadow duration-300"
        style={{
          height: 72,
          borderBottom: "1px solid #E0E0E0",
          boxShadow: scrolled ? "0 4px 24px rgba(26,92,42,0.10)" : "none",
        }}
        aria-label="Main navigation"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-full flex items-center justify-between">
          {/* Logo */}
          <a
            href="#home"
            className="flex items-center gap-2 no-underline"
            aria-label="StartupFlora home"
          >
            <div
              className="flex items-center justify-center rounded-full"
              style={{ width: 36, height: 36, backgroundColor: "#F0F7F1" }}
            >
              <Leaf size={20} style={{ color: "#1A5C2A" }} />
            </div>
            <span
              className="font-display font-extrabold text-xl hidden sm:block"
              style={{ color: "#1A5C2A" }}
            >
              StartupFlora
            </span>
          </a>

          {/* Desktop Nav Links */}
          <ul className="hidden lg:flex items-center gap-7 list-none m-0 p-0">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="text-sm font-medium transition-colors duration-150 no-underline relative"
                  style={{
                    color: activeLink === link.label ? "#1A5C2A" : "#3a3a3a",
                  }}
                  onClick={() => setActiveLink(link.label)}
                >
                  {link.label}
                  {activeLink === link.label && (
                    <span
                      className="absolute -bottom-1 left-0 right-0 h-0.5 rounded-full"
                      style={{ backgroundColor: "#1A5C2A" }}
                    />
                  )}
                </a>
              </li>
            ))}
          </ul>

          {/* Right: Phone + CTA */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="tel:18005710809"
              className="flex items-center gap-1.5 text-sm font-semibold no-underline"
              style={{ color: "#1A5C2A" }}
            >
              <Phone size={14} />
              1800-571-0809
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center text-sm font-bold text-white transition-all duration-200 no-underline"
              style={{
                backgroundColor: "#1A5C2A",
                borderRadius: 100,
                padding: "10px 20px",
              }}
              onMouseEnter={handleCtaBtnEnter}
              onMouseLeave={handleCtaBtnLeave}
            >
              Talk to an Expert
            </a>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            className="lg:hidden flex items-center justify-center rounded-lg p-2"
            style={{ color: "#1A5C2A" }}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Overlay */}
      {mobileOpen && (
        <div
          ref={overlayRef}
          className="fixed inset-0 z-40 lg:hidden"
          style={{ backgroundColor: "rgba(0,0,0,0.4)" }}
          onClick={closeMobile}
          onKeyDown={(e) => {
            if (e.key === "Escape") closeMobile();
          }}
          aria-hidden="true"
        />
      )}

      {/* Mobile Drawer */}
      <dialog
        open={mobileOpen}
        className="fixed top-0 right-0 h-full w-72 bg-white z-50 lg:hidden transition-transform duration-300 shadow-2xl m-0 border-0 p-0"
        style={{
          transform: mobileOpen ? "translateX(0)" : "translateX(100%)",
          paddingTop: 72,
          maxHeight: "100vh",
        }}
        aria-label="Mobile navigation"
      >
        <div className="flex flex-col gap-1 p-6">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="block px-4 py-3 rounded-xl text-sm font-semibold no-underline transition-colors duration-150"
              style={{
                color: activeLink === link.label ? "#1A5C2A" : "#3a3a3a",
                backgroundColor:
                  activeLink === link.label ? "#F0F7F1" : "transparent",
              }}
              onClick={() => {
                setActiveLink(link.label);
                closeMobile();
              }}
            >
              {link.label}
            </a>
          ))}
          <div className="mt-4 pt-4" style={{ borderTop: "1px solid #E0E0E0" }}>
            <a
              href="tel:18005710809"
              className="flex items-center gap-2 px-4 py-3 text-sm font-semibold no-underline"
              style={{ color: "#1A5C2A" }}
            >
              <Phone size={14} />
              1800-571-0809
            </a>
            <button
              type="button"
              className="mt-3 w-full flex items-center justify-center text-sm font-bold text-white"
              style={{
                backgroundColor: "#1A5C2A",
                borderRadius: 100,
                padding: "12px 24px",
                border: "none",
                cursor: "pointer",
              }}
              onClick={() => {
                closeMobile();
                window.location.hash = "#contact";
              }}
            >
              Talk to an Expert
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
