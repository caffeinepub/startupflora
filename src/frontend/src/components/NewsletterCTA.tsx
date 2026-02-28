import { AlertCircle, CheckCircle, Loader2 } from "lucide-react";
import { useState } from "react";
import { useActor } from "../hooks/useActor";

type FormState = "idle" | "loading" | "success" | "error";

export function NewsletterCTA() {
  const [email, setEmail] = useState("");
  const [formState, setFormState] = useState<FormState>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const { actor } = useActor();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) {
      setErrorMsg("Please enter a valid email address.");
      setFormState("error");
      return;
    }

    setFormState("loading");
    setErrorMsg("");

    try {
      if (!actor) throw new Error("Not connected");
      await actor.addEmail(email, BigInt(Date.now()));
      setFormState("success");
      setEmail("");
    } catch (err) {
      console.error("Newsletter signup error:", err);
      setErrorMsg("Something went wrong. Please try again.");
      setFormState("error");
    }
  };

  return (
    <section
      id="newsletter"
      style={{ backgroundColor: "#EAF5EB", padding: "60px 0" }}
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left: Form */}
          <div>
            <p
              className="text-lg font-medium mb-1"
              style={{ color: "#1A1A1A" }}
            >
              Get access to the
            </p>
            <h2
              className="font-display font-extrabold text-4xl md:text-5xl mb-6"
              style={{ color: "#1A5C2A" }}
            >
              Funding Guide
            </h2>
            <p
              className="text-sm mb-6 leading-relaxed"
              style={{ color: "#4A4A4A" }}
            >
              India's most comprehensive funding guide for startups. Get
              actionable insights on seed funding, government grants, and
              investor networks — free.
            </p>

            {formState === "success" ? (
              <output
                className="flex items-center gap-3 rounded-2xl p-5"
                style={{
                  backgroundColor: "#FFFFFF",
                  border: "1.5px solid #1A5C2A",
                  display: "flex",
                }}
                aria-live="polite"
              >
                <CheckCircle
                  size={24}
                  style={{ color: "#1A5C2A", flexShrink: 0 }}
                />
                <p
                  className="font-semibold text-sm"
                  style={{ color: "#1A5C2A" }}
                >
                  You'll receive the Funding Guide shortly! 🎉
                </p>
              </output>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (formState === "error") setFormState("idle");
                    }}
                    placeholder="Enter your email address"
                    className="flex-1 text-sm font-medium outline-none transition-all duration-200"
                    style={{
                      height: 48,
                      borderRadius: 100,
                      border:
                        formState === "error"
                          ? "2px solid #DC2626"
                          : "1.5px solid #C0D8C0",
                      backgroundColor: "#FFFFFF",
                      padding: "0 20px",
                      color: "#1A1A1A",
                      fontSize: 14,
                    }}
                    onFocus={(e) => {
                      if (formState !== "error") {
                        e.target.style.borderColor = "#1A5C2A";
                        e.target.style.boxShadow =
                          "0 0 0 3px rgba(26,92,42,0.12)";
                      }
                    }}
                    onBlur={(e) => {
                      if (formState !== "error") {
                        e.target.style.borderColor = "#C0D8C0";
                        e.target.style.boxShadow = "none";
                      }
                    }}
                    required
                    aria-label="Email address for Funding Guide"
                    aria-describedby={
                      formState === "error" ? "email-error" : undefined
                    }
                    disabled={formState === "loading"}
                  />
                  <button
                    type="submit"
                    disabled={formState === "loading"}
                    className="flex items-center justify-center gap-2 font-bold text-sm text-white transition-all duration-200 flex-shrink-0"
                    style={{
                      height: 48,
                      borderRadius: 100,
                      padding: "0 28px",
                      backgroundColor:
                        formState === "loading" ? "#4A8B4A" : "#1A5C2A",
                      border: "none",
                      cursor:
                        formState === "loading" ? "not-allowed" : "pointer",
                    }}
                    onMouseEnter={(e) => {
                      if (formState !== "loading") {
                        e.currentTarget.style.backgroundColor = "#145222";
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (formState !== "loading") {
                        e.currentTarget.style.backgroundColor = "#1A5C2A";
                      }
                    }}
                  >
                    {formState === "loading" ? (
                      <>
                        <Loader2 size={14} className="animate-spin" />
                        Sending...
                      </>
                    ) : (
                      "Get Access"
                    )}
                  </button>
                </div>

                {formState === "error" && (
                  <div
                    id="email-error"
                    className="flex items-center gap-2 mt-3"
                    role="alert"
                    aria-live="assertive"
                  >
                    <AlertCircle
                      size={14}
                      style={{ color: "#DC2626", flexShrink: 0 }}
                    />
                    <p
                      className="text-xs font-medium"
                      style={{ color: "#DC2626" }}
                    >
                      {errorMsg}
                    </p>
                  </div>
                )}
              </form>
            )}
          </div>

          {/* Right: Book image */}
          <div className="flex items-center justify-center">
            <img
              src="/assets/generated/funding-guide-book.dim_400x520.png"
              alt="StartupFlora Funding Guide 2026"
              className="animate-float-book"
              style={{
                maxWidth: 260,
                width: "100%",
                objectFit: "contain",
                filter: "drop-shadow(0 24px 40px rgba(26,92,42,0.2))",
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
