import {
  ArrowRight,
  Badge,
  BookOpen,
  Building2,
  DollarSign,
  FileText,
  Landmark,
  Mail,
  Receipt,
  Rocket,
  Scale,
  Search,
  Share2,
  Shield,
  Star,
  TrendingUp,
  Users,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useState } from "react";

interface ServiceItem {
  icon: LucideIcon;
  name: string;
  desc: string;
}

type TabKey = "start-new" | "market-me" | "fund-me" | "protect-me";

const tabs: { key: TabKey; label: string }[] = [
  { key: "start-new", label: "START NEW" },
  { key: "market-me", label: "MARKET ME" },
  { key: "fund-me", label: "FUND ME" },
  { key: "protect-me", label: "PROTECT ME" },
];

const tabContent: Record<TabKey, ServiceItem[]> = {
  "start-new": [
    {
      icon: Rocket,
      name: "Startup Registration",
      desc: "Get DPIIT recognition in 7 days.",
    },
    {
      icon: Building2,
      name: "Company Incorporation",
      desc: "Register Pvt Ltd, LLP, OPC and more.",
    },
    {
      icon: Badge,
      name: "MSME Registration",
      desc: "Unlock government benefits for your business.",
    },
    {
      icon: Receipt,
      name: "GST Registration",
      desc: "Get GST-compliant within 3 working days.",
    },
  ],
  "market-me": [
    {
      icon: Share2,
      name: "Social Media Marketing",
      desc: "Grow your brand across all platforms.",
    },
    {
      icon: Mail,
      name: "Email Marketing",
      desc: "High-converting campaigns for your audience.",
    },
    {
      icon: Search,
      name: "SEO Services",
      desc: "Rank higher on Google and drive organic traffic.",
    },
    {
      icon: TrendingUp,
      name: "Performance Marketing",
      desc: "Data-driven paid ads that deliver ROI.",
    },
  ],
  "fund-me": [
    {
      icon: DollarSign,
      name: "Seed Funding",
      desc: "Connect with early-stage investors.",
    },
    {
      icon: Users,
      name: "Angel Investors",
      desc: "Access our curated angel investor network.",
    },
    {
      icon: Landmark,
      name: "Government Grants",
      desc: "Claim grants your startup is eligible for.",
    },
    {
      icon: Star,
      name: "Startup India Scheme",
      desc: "Get certified and unlock scheme benefits.",
    },
  ],
  "protect-me": [
    {
      icon: Shield,
      name: "ISO Certification",
      desc: "ISO 9001, 14001, 27001 and more.",
    },
    {
      icon: BookOpen,
      name: "Trademark Registration",
      desc: "Protect your brand identity legally.",
    },
    {
      icon: Scale,
      name: "Legal Compliance",
      desc: "Stay 100% compliant with all regulations.",
    },
    {
      icon: FileText,
      name: "Tax Filing",
      desc: "Hassle-free ITR filing for your business.",
    },
  ],
};

function ServiceCard({ icon: Icon, name, desc }: ServiceItem) {
  return (
    <div
      className="group rounded-2xl p-6 bg-white cursor-pointer transition-all duration-250 flex flex-col gap-4"
      style={{
        border: "1px solid #E0E0E0",
        boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget;
        el.style.boxShadow = "0 8px 32px rgba(26,92,42,0.12)";
        el.style.borderTopColor = "#1A5C2A";
        el.style.borderTopWidth = "3px";
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget;
        el.style.boxShadow = "0 2px 8px rgba(0,0,0,0.04)";
        el.style.borderTopColor = "#E0E0E0";
        el.style.borderTopWidth = "1px";
      }}
    >
      <div
        className="flex items-center justify-center rounded-xl flex-shrink-0"
        style={{ width: 48, height: 48, backgroundColor: "#F0F7F1" }}
      >
        <Icon size={24} style={{ color: "#1A5C2A" }} />
      </div>
      <div className="flex flex-col gap-1 flex-1">
        <h3
          className="font-display font-bold text-sm leading-tight"
          style={{ color: "#1A1A1A" }}
        >
          {name}
        </h3>
        <p className="text-xs leading-relaxed" style={{ color: "#4A4A4A" }}>
          {desc}
        </p>
      </div>
      <a
        href="#contact"
        className="flex items-center gap-1 text-xs font-semibold no-underline transition-opacity duration-150 hover:opacity-70"
        style={{ color: "#1A5C2A" }}
      >
        Know More <ArrowRight size={12} />
      </a>
    </div>
  );
}

export function GuideFloraTab() {
  const [activeTab, setActiveTab] = useState<TabKey>("start-new");
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [displayedTab, setDisplayedTab] = useState<TabKey>("start-new");

  const handleTabChange = (key: TabKey) => {
    if (key === activeTab) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setActiveTab(key);
      setDisplayedTab(key);
      setIsTransitioning(false);
    }, 200);
  };

  return (
    <section
      id="guide"
      style={{ backgroundColor: "#F0F7F1", padding: "80px 0" }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <h2
          className="font-display font-extrabold text-3xl md:text-4xl text-center mb-8"
          style={{ color: "#1A5C2A" }}
        >
          Guide me FLORA
        </h2>

        {/* Tab Bar */}
        <div
          className="flex flex-wrap items-center justify-center gap-3 mb-10"
          role="tablist"
          aria-label="Service categories"
        >
          {tabs.map((tab) => {
            const isActive = tab.key === activeTab;
            return (
              <button
                type="button"
                key={tab.key}
                role="tab"
                aria-selected={isActive}
                aria-controls={`tab-panel-${tab.key}`}
                onClick={() => handleTabChange(tab.key)}
                className="font-bold text-sm transition-all duration-200"
                style={{
                  borderRadius: 100,
                  padding: "10px 22px",
                  backgroundColor: isActive ? "#1A5C2A" : "#FFFFFF",
                  color: isActive ? "#FFFFFF" : "#1A5C2A",
                  border: "2px solid #1A5C2A",
                  cursor: "pointer",
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Tab Content */}
        <div
          id={`tab-panel-${displayedTab}`}
          role="tabpanel"
          aria-label={`${displayedTab} services`}
          style={{
            opacity: isTransitioning ? 0 : 1,
            transform: isTransitioning ? "translateY(8px)" : "translateY(0)",
            transition: "opacity 0.2s ease, transform 0.2s ease",
          }}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {tabContent[displayedTab].map((service) => (
              <ServiceCard key={service.name} {...service} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
