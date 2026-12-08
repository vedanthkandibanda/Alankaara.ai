
import { Play, Sparkles, Shirt, Monitor, Camera } from 'lucide-react';

export default function DemoSection() {
  const benefits = [
    {
      icon: <Shirt size={21} />,
      title: 'Explore Outfits',
      description: 'Discover sarees, bridal collections and groom wear.'
    },
    {
      icon: <Sparkles size={21} />,
      title: 'Experience AI',
      description: 'Visualise different looks through virtual try-on.'
    },
    {
      icon: <Camera size={21} />,
      title: 'Capture Your Look',
      description: 'Save and share your favourite virtual looks.'
    }
  ];

  return (
    <section className="demo-section" id="demo">
      <div className="container">

        <div className="demo-heading">
          <span className="section-label">DISCOVER THE EXPERIENCE</span>
          <h2>
            A New Dimension of
            <span> Fashion Shopping.</span>
          </h2>
          <p>
            Bring the fitting-room experience into the digital age.
            Let customers explore styles and discover their perfect look
            with Alankaara.ai.
          </p>
        </div>

        <div className="demo-video-wrapper">
          <div className="demo-video-poster">
            <img
              src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1600&q=85"
              alt="Indian traditional fashion demonstration"
              loading="lazy"
            />

            <div className="demo-video-shade"></div>

            <div className="demo-play-content">
              <div className="demo-play-icon">
                <Play size={25} fill="currentColor" />
              </div>
              <span>THE ALANKAARA.AI EXPERIENCE</span>
              <small>Your showroom. Reimagined.</small>
            </div>

            <div className="demo-video-tag">
              <Sparkles size={15} />
              AI VIRTUAL TRY-ON
            </div>
          </div>
        </div>

        <div className="demo-benefits">
          {benefits.map((benefit, index) => (
            <div className="demo-benefit" key={index}>
              <div className="demo-benefit-icon">
                {benefit.icon}
              </div>
              <div>
                <h3>{benefit.title}</h3>
                <p>{benefit.description}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
