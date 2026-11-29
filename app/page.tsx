"use client";

import { FormEvent, useEffect, useState } from "react";

const FUNCTION_URL =
  "https://qlkukjcrtlutimvilizo.supabase.co/functions/v1/waitlist-signup";

const validSources = new Set(["youtube", "instagram", "facebook"]);

export default function Home() {
  const [email, setEmail] = useState("");
  const [useCase, setUseCase] = useState("");
  const [website, setWebsite] = useState("");
  const [source, setSource] = useState("direct");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const candidate = params.get("source")?.toLowerCase() ?? "direct";
    setSource(validSources.has(candidate) ? candidate : "direct");
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "loading") return;

    setStatus("loading");
    setMessage("");

    try {
      const response = await fetch(FUNCTION_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          source,
          use_case: useCase,
          website,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data?.error || "We couldn't join the waitlist.");
      }

      setStatus("success");
      setMessage(
        data?.alreadyJoined
          ? "You're already on the list."
          : "You're in. We'll keep you posted."
      );
      setEmail("");
      setUseCase("");
      setWebsite("");
    } catch (error) {
      setStatus("error");
      setMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    }
  }

  return (
    <main className="page">
      <div className="ambient ambientOne" aria-hidden="true" />
      <div className="ambient ambientTwo" aria-hidden="true" />

      <header className="nav">
        <div className="brand" aria-label="Ombre">
          <span className="brandMark" aria-hidden="true">◐</span>
          <span>Ombre</span>
        </div>
      </header>

      <section className="hero">
        <div className="eyebrow">A new kind of AI workspace</div>
        <h1>Your AI team is coming.</h1>
        <p className="subhead">
          Ombre brings General AI and specialized AI Mentors together around
          your work — so your AI can work with you, not just answer you.
        </p>

        {status === "success" ? (
          <div className="success" role="status">
            <strong>You&apos;re on the list.</strong>
            <span>{message}</span>
          </div>
        ) : (
          <form className="waitlist" onSubmit={handleSubmit}>
            <label className="srOnly" htmlFor="email">Email address</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="Enter your email"
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
              maxLength={254}
              disabled={status === "loading"}
            />

            <label className="srOnly" htmlFor="useCase">
              What would you use AI for?
            </label>
            <input
              id="useCase"
              name="useCase"
              type="text"
              placeholder="What would you use AI for? (optional)"
              value={useCase}
              onChange={(event) => setUseCase(event.target.value)}
              maxLength={500}
              className="optionalInput"
              disabled={status === "loading"}
            />

            <input
              className="honeypot"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              value={website}
              onChange={(event) => setWebsite(event.target.value)}
              name="website"
            />

            <button type="submit" disabled={status === "loading"}>
              {status === "loading" ? "Joining…" : "Join the waitlist"}
            </button>
          </form>
        )}

        {status === "error" && (
          <p className="formError" role="alert">{message}</p>
        )}

        <p className="note">Be first to know when Ombre is ready.</p>
      </section>

      <footer className="footer">
        <span>Ombre</span>
        <span>Building a better way to work with AI.</span>
      </footer>
    </main>
  );
}
