
import {
  Sparkles,
  Shirt,
  Crown,
  CheckCircle2,
  ArrowRight
} from 'lucide-react';

const specialities = [
  {
    icon: Shirt,
    title: 'Saree Specialisation',
    description: 'Explore sarees with different pallu, pleat and draping styles.'
  },
  {
    icon: Crown,
    title: 'Bridal & Groom Wear',
    description: 'Bring bridal outfits, sherwanis and suits into the virtual experience.'
  },
  {
    icon: Sparkles,
    title: 'Intelligent Technology',
    description: 'Create a more interactive and engaging fashion discovery experience.'
  }
];

export default function AboutAlankaara() {
  return (
    <section className="about-section" id="about">
      <div className="container">

        <div className="about-layout">

          <div className="about-visual">
            <div className="about-main-image">
              <img
                src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1000&q=85"
                alt="Indian traditional saree fashion"
                loading="lazy"
              />
            </div>

            <div className="about-image-accent">
              <span>ALANKAARA.AI</span>
              <strong>Tradition, Reimagined.</strong>
            </div>

            <div className="about-image-number">01</div>
          </div>

          <div className="about-content">
            <span className="section-label">WHY ALANKAARA.AI</span>

            <h2>
              Where Indian
              <span> Tradition Meets Innovation.</span>
            </h2>

            <p className="about-description">
              Alankaara.ai brings together the elegance of Indian fashion
              and the possibilities of artificial intelligence.
              Our virtual try-on solutions are designed to help retailers
              transform how customers discover and experience clothing.
            </p>

            <p className="about-description">
              From traditional saree draping to bridal collections
              and groom wear, we focus on creating a specialised,
              interactive fashion experience for modern showrooms.
            </p>

            <div className="about-specialities">
              {specialities.map((item) => {
                const Icon = item.icon;

                return (
                  <div className="about-speciality" key={item.title}>
                    <div className="about-speciality-icon">
                      <Icon size={21} />
                    </div>

                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <a href="#enquiry" className="primary-btn about-cta">
              Explore Our Solutions <ArrowRight size={16} />
            </a>

          </div>
        </div>

        <div className="about-bottom">
          <div>
            <CheckCircle2 size={19} />
            <span>Specialised Fashion Experience</span>
          </div>
          <div>
            <CheckCircle2 size={19} />
            <span>Flexible Display Configurations</span>
          </div>
          <div>
            <CheckCircle2 size={19} />
            <span>Retail-Focused Solutions</span>
          </div>
        </div>

      </div>
    </section>
  );
}
