
import { ArrowRight, Play, Sparkles, CheckCircle2 } from 'lucide-react';

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="container hero-container">

        <div className="hero-content">
          <div className="hero-eyebrow">
            <span className="gold-line"></span>
            THE FUTURE OF FASHION RETAIL
          </div>

          <h1>
            Tradition Meets
            <span> Intelligent </span>
            Elegance.
          </h1>

          <p className="hero-description">
            Transform your showroom with AI-powered virtual try-on
            technology. Let customers experience sarees, bridal
            collections and groom wear in an entirely new way.
          </p>

          <div className="hero-actions">
            <a
              href="https://wa.me/YOUR_WHATSAPP_NUMBER"
              target="_blank"
              rel="noreferrer"
              className="primary-btn"
            >
              Get a Quote <ArrowRight size={17} />
            </a>

            <a href="#demo" className="secondary-btn">
              <Play size={15} /> Watch Demo
            </a>
          </div>

          <div className="hero-trust">
            <div><CheckCircle2 size={15} /> Saree Draping Options</div>
            <div><CheckCircle2 size={15} /> Bridal & Groom Wear</div>
            <div><CheckCircle2 size={15} /> AI-Powered Experience</div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-image-frame">
            <img
              src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1000&q=85"
              alt="Elegant Indian saree fashion"
            />

            <div className="hero-image-overlay"></div>

            <div className="hero-image-caption">
              <Sparkles size={17} />
              <div>
                <strong>A New Way to Experience Fashion</strong>
                <span>Powered by Alankaara.ai</span>
              </div>
            </div>
          </div>

          <div className="hero-decoration"></div>
        </div>

      </div>

      <div className="hero-bottom container">
        <span>INNOVATION</span>
        <span className="hero-bottom-line"></span>
        <span>TRADITION</span>
        <span className="hero-bottom-line"></span>
        <span>EXPERIENCE</span>
      </div>
    </section>
  );
}
