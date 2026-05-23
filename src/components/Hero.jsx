import "../styles/Hero.css"

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-glow" />

      <div className="hero-badge">
        <span className="hero-badge-dot" />
        Members only club
      </div>

      <h1 className="hero-title">
        rewarding the <span className="text-gradient">good</span>
      </h1>

      <p className="hero-sub">
        India's most rewarding credit card payment platform.
        Pay bills, earn coins, build trust.
      </p>

      <div className="hero-buttons">
        <button className="btn-primary">Join CRED</button>
        <button className="btn-outline">See how it works →</button>
      </div>

      <div className="hero-scroll">
        <span>scroll to explore</span>
        <span className="hero-scroll-arrow">↓</span>
      </div>
    </section>
  )
}
