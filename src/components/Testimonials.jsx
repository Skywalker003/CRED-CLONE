import "../styles/Testimonials.css"
import { useScrollReveal } from "../hooks/useScrollReveal"

const testimonials = [
  { name: "Rohan M.", store: "App Store", text: "Best app for credit card users. The rewards are genuinely useful and the UI is stunning." },
  { name: "Priya S.", store: "Play Store", text: "The credit score tracker is so much better than anything else out there. Highly recommend." },
  { name: "Aditya K.", store: "App Store", text: "CRED coins have saved me thousands on travel and shopping. Worth every penny." },
]

export default function Testimonials() {
  const ref = useScrollReveal()

  return (
    <section className="testimonials reveal" ref={ref}>
      <div className="section-header">
        <p className="section-eyebrow">What members say</p>
        <h2 className="section-title">Trusted by millions</h2>
      </div>

      <div className="testimonials-rating">
        <div>
          <div className="rating-score text-gradient">4.7</div>
        </div>
        <div className="rating-details">
          <div className="rating-stars">★★★★★</div>
          <div className="rating-count">2,00,000+ ratings on App Store</div>
        </div>

        <div className="rating-divider" />

        <div className="rating-store">
          <div className="rating-store-name">Play Store</div>
          <div className="rating-store-score text-gradient">4.6 ★</div>
        </div>

        <div className="rating-divider" />

        <div className="rating-store">
          <div className="rating-store-name">Members</div>
          <div className="rating-store-score text-gradient">8M+</div>
        </div>
      </div>

      <div className="testimonials-grid">
        {testimonials.map((t, i) => (
          <div key={i} className="testimonial-card">
            <div className="testimonial-stars">{"★".repeat(5)}</div>
            <p className="testimonial-text">"{t.text}"</p>
            <div className="testimonial-footer">
              <span className="testimonial-name">{t.name}</span>
              <span className="testimonial-store">{t.store}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
