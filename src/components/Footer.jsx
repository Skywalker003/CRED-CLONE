import "../styles/Footer.css"
import { useScrollReveal } from "../hooks/useScrollReveal"
import { FaTwitter, FaInstagram, FaLinkedin } from "react-icons/fa"

const footerLinks = [
  { title: "Company", items: ["About", "Careers", "Blog", "Press"] },
  { title: "Legal", items: ["Privacy Policy", "Terms of Use", "Security"] },
  { title: "Support", items: ["Help Center", "Contact Us", "Status"] },
]

export default function Footer() {
  const ref = useScrollReveal()

  return (
    <footer className="footer reveal" ref={ref}>
      <div className="footer-grid">
        <div className="footer-brand">
          <div className="footer-brand-logo text-gradient">CRED</div>
          <p className="footer-brand-desc">
            Rewarding the good. India's most trusted credit card payment platform.
          </p>
        </div>

        {footerLinks.map((col) => (
          <div key={col.title} className="footer-col">
            <h4 className="footer-col-title">{col.title}</h4>
            <ul>
              {col.items.map((item) => (
                <li key={item}><a href="#">{item}</a></li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="footer-bottom">
        <p className="footer-copy">© 2024 CRED. All rights reserved.</p>
        <div className="footer-social">
          <a href="#" aria-label="Twitter"><FaTwitter /></a>
          <a href="#" aria-label="Instagram"><FaInstagram /></a>
          <a href="#" aria-label="LinkedIn"><FaLinkedin /></a>
        </div>
      </div>
    </footer>
  )
}
