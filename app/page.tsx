export default function Home() {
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

        <form className="waitlist" action="#" method="post">
          <label className="srOnly" htmlFor="email">Email address</label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="Enter your email"
            autoComplete="email"
            required
          />
          <button type="submit">Join the waitlist</button>
        </form>

        <p className="note">Be first to know when Ombre is ready.</p>
      </section>

      <footer className="footer">
        <span>Ombre</span>
        <span>Building a better way to work with AI.</span>
      </footer>
    </main>
  );
}
