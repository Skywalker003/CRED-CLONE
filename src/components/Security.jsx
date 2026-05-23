import "../styles/Security.css"
import { useScrollReveal } from "../hooks/useScrollReveal"
import { FaShieldAlt, FaLock, FaEye, FaCheckCircle } from "react-icons/fa"

const securityItems = [
  { Icon: FaShieldAlt, title: "256-bit Encryption", desc: "Bank-grade security for every transaction you make." },
  { Icon: FaLock, title: "Secure Payments", desc: "PCI-DSS compliant payment infrastructure, always." },
  { Icon: FaEye, title: "Privacy First", desc: "We never sell your data to anyone. Ever." },
  { Icon: FaCheckCircle, title: "RBI Compliant", desc: "Regulated and audited by India's central bank." },
]

export default function Security() {
  const ref = useScrollReveal()

  return (
    <section className="security reveal" ref={ref} id="security">
      <div className="section-header">
        <p className="section-eyebrow">Your safety</p>
        <h2 className="section-title">Built on trust</h2>
      </div>

      <div className="security-grid">
        {securityItems.map(({ Icon, title, desc }, i) => (
          <div key={i} className="security-card">
            <div className="security-icon"><Icon /></div>
            <h3 className="security-title">{title}</h3>
            <p className="security-desc">{desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
