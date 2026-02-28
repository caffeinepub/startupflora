import { Leaf, Mail, MapPin, Phone } from "lucide-react";

const quickLinks = [
  "Home",
  "About Us",
  "Success Stories",
  "Incubation Centers",
  "Business Suchna",
  "Contact Us",
  "T&C",
  "Privacy Policy",
  "Refund Policy",
];

const offices = [
  { city: "Jaipur", address: "7th Fl, Galaxy Avenue, Tonk Rd, 302015" },
  { city: "Ahmedabad", address: "SG Highway, Satellite, 380054" },
  { city: "Hyderabad", address: "Hitech City, Madhapur, 500081" },
  { city: "Gurugram", address: "Cyber Hub, DLF Phase 2, 122002" },
];

const campaigns = [
  { name: "Business Suchna" },
  { name: "Startup Suchna" },
  { name: "MSME Suchna" },
];

const cities = ["Jaipur", "Ahmedabad", "Hyderabad", "Gurugram"];

function handleLinkEnter(e: React.MouseEvent<HTMLAnchorElement>) {
  e.currentTarget.style.color = "#A8D600";
}
function handleLinkLeave(e: React.MouseEvent<HTMLAnchorElement>) {
  e.currentTarget.style.color = "rgba(255,255,255,0.7)";
}
function handleCampaignEnter(e: React.MouseEvent<HTMLDivElement>) {
  e.currentTarget.style.backgroundColor = "rgba(168,214,0,0.15)";
}
function handleCampaignLeave(e: React.MouseEvent<HTMLDivElement>) {
  e.currentTarget.style.backgroundColor = "rgba(168,214,0,0.08)";
}

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      id="contact"
      style={{ backgroundColor: "#0F3D1A", color: "white", paddingTop: 64 }}
      aria-label="Site footer"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-10">
          <div className="flex items-center gap-2">
            <div
              className="flex items-center justify-center rounded-full"
              style={{
                width: 36,
                height: 36,
                backgroundColor: "rgba(168,214,0,0.15)",
              }}
            >
              <Leaf size={18} style={{ color: "#A8D600" }} />
            </div>
            <span
              className="font-display font-extrabold text-xl"
              style={{ color: "#FFFFFF" }}
            >
              StartupFlora
            </span>
          </div>
          <div className="flex flex-wrap gap-2 sm:ml-6">
            {cities.map((city) => (
              <span
                key={city}
                className="text-xs font-semibold px-3 py-1.5 rounded-lg"
                style={{
                  backgroundColor: "rgba(255,255,255,0.08)",
                  color: "#A8D600",
                  border: "1px solid rgba(168,214,0,0.2)",
                }}
              >
                {city}
              </span>
            ))}
          </div>
        </div>

        <div
          style={{
            height: 1,
            backgroundColor: "rgba(255,255,255,0.08)",
            marginBottom: 40,
          }}
          aria-hidden="true"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          <div>
            <h3
              className="font-display font-bold text-sm uppercase tracking-wider mb-4"
              style={{ color: "#A8D600" }}
            >
              Quick Links
            </h3>
            <ul className="flex flex-col gap-2 list-none m-0 p-0">
              {quickLinks.map((link) => (
                <li key={link}>
                  <a
                    href="#home"
                    className="text-xs font-medium no-underline transition-colors duration-150"
                    style={{ color: "rgba(255,255,255,0.7)" }}
                    onMouseEnter={handleLinkEnter}
                    onMouseLeave={handleLinkLeave}
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3
              className="font-display font-bold text-sm uppercase tracking-wider mb-4"
              style={{ color: "#A8D600" }}
            >
              Contact Us
            </h3>
            <div className="flex flex-col gap-3">
              <a
                href="mailto:info@startupflora.com"
                className="flex items-start gap-2 text-xs font-medium no-underline transition-colors duration-150"
                style={{ color: "rgba(255,255,255,0.7)" }}
                onMouseEnter={handleLinkEnter}
                onMouseLeave={handleLinkLeave}
              >
                <Mail size={12} className="mt-0.5 flex-shrink-0" />
                info@startupflora.com
              </a>
              <a
                href="tel:18005710809"
                className="flex items-start gap-2 text-xs font-medium no-underline transition-colors duration-150"
                style={{ color: "rgba(255,255,255,0.7)" }}
                onMouseEnter={handleLinkEnter}
                onMouseLeave={handleLinkLeave}
              >
                <Phone size={12} className="mt-0.5 flex-shrink-0" />
                1800-571-0809
              </a>
              <div
                className="flex items-start gap-2 text-xs font-medium"
                style={{ color: "rgba(255,255,255,0.7)" }}
              >
                <MapPin size={12} className="mt-0.5 flex-shrink-0" />
                7th floor, Galaxy Avenue, Tonk Road, Jaipur, 302015
              </div>
            </div>
          </div>

          <div>
            <h3
              className="font-display font-bold text-sm uppercase tracking-wider mb-4"
              style={{ color: "#A8D600" }}
            >
              Our Offices
            </h3>
            <div className="flex flex-col gap-3">
              {offices.map((office) => (
                <div key={office.city}>
                  <p
                    className="text-xs font-bold mb-0.5"
                    style={{ color: "rgba(255,255,255,0.9)" }}
                  >
                    {office.city}
                  </p>
                  <p
                    className="text-xs"
                    style={{ color: "rgba(255,255,255,0.55)" }}
                  >
                    {office.address}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3
              className="font-display font-bold text-sm uppercase tracking-wider mb-4"
              style={{ color: "#A8D600" }}
            >
              Our Campaign
            </h3>
            <div className="flex flex-col gap-3">
              {campaigns.map((campaign) => (
                <div
                  key={campaign.name}
                  className="rounded-lg p-3 cursor-pointer transition-all duration-200"
                  style={{
                    backgroundColor: "rgba(168,214,0,0.08)",
                    border: "1px solid rgba(168,214,0,0.15)",
                  }}
                  onMouseEnter={handleCampaignEnter}
                  onMouseLeave={handleCampaignLeave}
                >
                  <p className="text-xs font-bold" style={{ color: "#A8D600" }}>
                    {campaign.name}
                  </p>
                  <p
                    className="text-xs mt-0.5"
                    style={{ color: "rgba(255,255,255,0.55)" }}
                  >
                    Business initiative →
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div
          style={{
            borderTop: "1px solid rgba(255,255,255,0.08)",
            padding: "20px 0 32px",
          }}
        >
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <p
              style={{
                fontSize: 11,
                color: "rgba(255,255,255,0.45)",
                maxWidth: 520,
                lineHeight: 1.7,
              }}
            >
              <strong style={{ color: "rgba(255,255,255,0.6)" }}>
                Disclaimer:
              </strong>{" "}
              StartupFlora is a consultancy service provider. We are not
              associated with any Government agency. All trademarks belong to
              their respective owners. Services are subject to terms and
              conditions.
            </p>
            <div className="flex flex-col items-start md:items-end gap-1">
              <p
                className="text-xs font-medium whitespace-nowrap"
                style={{ color: "rgba(255,255,255,0.6)" }}
              >
                © {year} StartupFlora. All rights reserved.
              </p>
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                  typeof window !== "undefined" ? window.location.hostname : "",
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs no-underline transition-opacity duration-200 hover:opacity-80"
                style={{ color: "rgba(255,255,255,0.4)" }}
              >
                Built with ❤️ using caffeine.ai
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
