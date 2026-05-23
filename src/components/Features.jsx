import "../styles/Features.css"
import { useScrollReveal } from "../hooks/useScrollReveal"
import { FaCreditCard, FaGift, FaChartLine, FaBolt, FaCoins, FaPercent } from "react-icons/fa"

const features = [
  { Icon: FaCreditCard, title: "Credit Bill Payments", desc: "Pay all your credit card bills in one place and earn rewards every time." },
  { Icon: FaGift, title: "Exclusive Rewards", desc: "Redeem CRED coins at 1000+ premium brands and experiences." },
  { Icon: FaChartLine, title: "Credit Score", desc: "Track, understand and improve your credit score for free." },
  { Icon: FaBolt, title: "CRED UPI", desc: "Make instant UPI payments directly from your bank account." },
  { Icon: FaCoins, title: "CRED Coins", desc: "Earn coins on every payment. Never let your rewards go to waste." },
  { Icon: FaPercent, title: "Cashback", desc: "Real cashback on premium purchases and subscriptions." },
]

export default function Features() {
  const ref = useScrollReveal()

  return (
    <section className="features reveal" ref={ref} id="features">
      <div className="section-header">
        <p className="section-eyebrow">What you get</p>
        <h2 className="section-title">Everything in one place</h2>
      </div>

      <div className="features-grid">
        {features.map(({ Icon, title, desc }, i) => (
          <div key={i} className="feature-card">
            <div className="feature-icon"><Icon /></div>
            <h3 className="feature-title">{title}</h3>
            <p className="feature-desc">{desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
