import { CONTACT } from '../data/courses.js'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div>
          <div className="footer__title">ThoughtFlows Medical Coding Academy</div>
          <p className="footer__tag">No:1 Medical Coding Academy · 14 branches across India</p>
        </div>
        <div className="footer__contact">
          <a href={`tel:${CONTACT.phoneDigits}`}>📞 {CONTACT.phone}</a>
          <a href={`https://wa.me/${CONTACT.phoneDigits}`} target="_blank" rel="noreferrer">💬 WhatsApp</a>
          <a href={`mailto:${CONTACT.email}`}>✉️ {CONTACT.email}</a>
        </div>
      </div>
      <div className="footer__bar">
        © {new Date().getFullYear()} ThoughtFlows Medical Coding Academy. All rights reserved.
      </div>
    </footer>
  )
}
