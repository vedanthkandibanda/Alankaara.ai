
import {
  MessageCircle,
  Mail,
  MapPin,
  ArrowUpRight
} from 'lucide-react';

export default function Footer() {
  const whatsappNumber = '919849923508';
  const email = 'YOUR_EMAIL_ADDRESS';
  const city = 'Hyderabad, Telangana';

  return (
    <footer className="footer" id="contact">
      <div className="container">

        <div className="footer-main">

          <div className="footer-brand">
            <a href="#home" className="footer-logo">
              Alankaara<span>.ai</span>
            </a>

            <p>
              Bringing Indian fashion and intelligent technology together
              through AI-powered virtual try-on experiences.
            </p>
          </div>

          <div className="footer-links">
            <h3>Explore</h3>
            <a href="#home">Home</a>
            <a href="#demo">Experience</a>
            <a href="#features">Features</a>
            <a href="#products">Our Products</a>
            <a href="#about">About Us</a>
          </div>

          <div className="footer-links">
            <h3>Our Solutions</h3>
            <a href="#products">Capacitive Touch</a>
            <a href="#products">IR Touch</a>
            <a href="#products">Wall Mount</a>
            <a href="#products">Standee</a>
            <a href="#sizes">Screen Sizes</a>
          </div>

          <div className="footer-contact">
            <h3>Get in Touch</h3>

            <a
              href={`https://wa.me/${whatsappNumber}`}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={17} />
              <span>WhatsApp Enquiry</span>
            </a>

            <a href={`mailto:${email}`}>
              <Mail size={17} />
              <span>{email}</span>
            </a>

            <div>
              <MapPin size={17} />
              <span>{city}</span>
            </div>

            <a href="#enquiry" className="footer-quote">
              Request a Quote <ArrowUpRight size={16} />
            </a>
          </div>

        </div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} Alankaara.ai.
            All rights reserved.
          </p>

          <a href="#home">Back to Top ↑</a>
        </div>

      </div>
    </footer>
  );
}
