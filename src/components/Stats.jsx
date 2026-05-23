import "../styles/Stats.css"
import { useCounter } from "../hooks/useCounter"
import { useScrollReveal } from "../hooks/useScrollReveal"

const stats = [
  { numeric: 8, suffix: "M+", label: "members" },
  { numeric: 1000, suffix: "+", label: "brands" },
  { numeric: 2, suffix: "M+", label: "rewards redeemed" },
  { numeric: 99, suffix: "%", label: "uptime" },
]

function StatItem({ numeric, suffix, label }) {
  const { count, ref } = useCounter(numeric)

  return (
    <div ref={ref} className="stat-item">
      <div className="stat-number text-gradient">{count}{suffix}</div>
      <div className="stat-label">{label}</div>
    </div>
  )
}

export default function Stats() {
  const ref = useScrollReveal()

  return (
    <section className="stats reveal" ref={ref}>
      <div className="stats-grid">
        {stats.map((stat, i) => (
          <StatItem key={i} {...stat} />
        ))}
      </div>
    </section>
  )
}
