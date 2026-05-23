import "../styles/About.css"
import { useScrollReveal } from "../hooks/useScrollReveal"

export default function About() {
  const ref = useScrollReveal()

  return (
    <section className="about reveal" ref={ref} id="about">
      <div className="about-inner">
        <div className="about-card">
          <div className="about-card-number text-gradient">750+</div>
          <div className="about-card-label">Average credit score of a CRED member</div>
          <div className="about-card-desc">Only creditworthy individuals are invited to join.</div>
        </div>

        <div className="about-text">
          <p className="section-eyebrow">Who gets in</p>
          <h2 className="about-headline">
            Not everyone<br />can be a member.
          </h2>
          <p className="about-body">
            CRED is an exclusive community of India's most creditworthy individuals.
            Your credit score is your passport to a world of rewards, offers, and experiences
            that no one else gets access to.
          </p>
          <button className="btn-outline-gold">Check your eligibility</button>
        </div>
      </div>
    </section>
  )
}
