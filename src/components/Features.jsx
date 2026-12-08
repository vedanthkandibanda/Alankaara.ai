
import {
  Sparkles,
  Shirt,
  Crown,
  Monitor,
  Hand,
  Library,
  QrCode,
  PanelsTopLeft,
  Headset
} from 'lucide-react';

const features = [
  {
    icon: Sparkles,
    title: 'Real-Time AI Try-On',
    description: 'Experience garments virtually with AI-powered visualisation.'
  },
  {
    icon: Shirt,
    title: 'Complete Saree Draping',
    description: 'Explore sarees with different pallu and pleat styles.'
  },
  {
    icon: Crown,
    title: 'Bridal & Groom Wear',
    description: 'Discover bridal outfits, sherwanis and suits virtually.'
  },
  {
    icon: Monitor,
    title: 'Smart Idle Display',
    description: 'Showcase shop offers, promotions and welcome messages.'
  },
  {
    icon: Hand,
    title: 'Interactive Touch',
    description: 'Allow customers to browse and switch outfits independently.'
  },
  {
    icon: Library,
    title: 'Expandable Catalogue',
    description: 'Maintain and update your store’s digital outfit collection.'
  },
  {
    icon: QrCode,
    title: 'Capture & Share',
    description: 'Capture favourite looks and share through WhatsApp or QR.'
  },
  {
    icon: PanelsTopLeft,
    title: 'Flexible Installation',
    description: 'Choose a wall-mounted or floor-standing configuration.'
  },
  {
    icon: Headset,
    title: 'Installation & Support',
    description: 'Get installation assistance and product training.'
  }
];

export default function Features() {
  return (
    <section className="features-section" id="features">
      <div className="container">

        <div className="features-heading">
          <span className="section-label">DESIGNED FOR MODERN RETAIL</span>
          <h2>
            More Than a Mirror.
            <span> A New Experience.</span>
          </h2>
          <p>
            Intelligent features designed to transform how customers
            explore fashion in your showroom.
          </p>
        </div>

        <div className="features-grid">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <article className="feature-card" key={index}>
                <div className="feature-icon">
                  <Icon size={24} strokeWidth={1.6} />
                </div>

                <h3>{feature.title}</h3>
                <p>{feature.description}</p>

                <span className="feature-number">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </article>
            );
          })}
        </div>

      </div>
    </section>
  );
}
