
import { Monitor, Radio, PanelsTopLeft, GalleryVerticalEnd, ArrowRight } from 'lucide-react';

const products = [
  {
    icon: Monitor,
    category: 'SCREEN TECHNOLOGY',
    title: 'Capacitive Touch',
    description:
      'A touch-enabled display designed for intuitive customer interaction and effortless outfit browsing.',
    image:
      'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=900&q=80'
  },
  {
    icon: Radio,
    category: 'SCREEN TECHNOLOGY',
    title: 'IR Touch',
    description:
      'An infrared touch display that lets customers interact directly with the virtual try-on interface.',
    image:
      'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=900&q=80'
  },
  {
    icon: PanelsTopLeft,
    category: 'INSTALLATION TYPE',
    title: 'Wall Mount',
    description:
      'A space-conscious installation that integrates the virtual try-on experience into your showroom.',
    image:
      'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=80'
  },
  {
    icon: GalleryVerticalEnd,
    category: 'INSTALLATION TYPE',
    title: 'Standee',
    description:
      'A floor-standing display option designed to create a dedicated interactive experience.',
    image:
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=900&q=80'
  }
];

export default function ProductTypes() {
  return (
    <section className="product-types-section" id="products">
      <div className="container">

        <div className="product-heading">
          <span className="section-label">EXPLORE OUR COLLECTION</span>
          <h2>
            Technology Designed
            <span> Around Your Space.</span>
          </h2>
          <p>
            Choose the screen technology and installation style
            that best suits your retail environment.
          </p>
        </div>

        <div className="product-category-label">
          <span>01</span>
          <h3>Choose Your Screen Technology</h3>
          <div></div>
        </div>

        <div className="product-types-grid">
          {products.slice(0, 2).map((product) => {
            const Icon = product.icon;

            return (
              <article className="product-type-card" key={product.title}>
                <div className="product-type-image">
                  <img src={product.image} alt={product.title} loading="lazy" />
                  <span className="product-image-category">
                    {product.category}
                  </span>
                </div>

                <div className="product-type-content">
                  <div className="product-type-icon">
                    <Icon size={21} />
                  </div>

                  <h3>{product.title}</h3>
                  <p>{product.description}</p>

                  <a href="#enquiry" className="product-select-link">
                    Explore this option <ArrowRight size={16} />
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        <div className="product-category-label mounting-label">
          <span>02</span>
          <h3>Select Your Installation Style</h3>
          <div></div>
        </div>

        <div className="product-types-grid">
          {products.slice(2, 4).map((product) => {
            const Icon = product.icon;

            return (
              <article className="product-type-card" key={product.title}>
                <div className="product-type-image">
                  <img src={product.image} alt={product.title} loading="lazy" />
                  <span className="product-image-category">
                    {product.category}
                  </span>
                </div>

                <div className="product-type-content">
                  <div className="product-type-icon">
                    <Icon size={21} />
                  </div>

                  <h3>{product.title}</h3>
                  <p>{product.description}</p>

                  <a href="#enquiry" className="product-select-link">
                    Explore this option <ArrowRight size={16} />
                  </a>
                </div>
              </article>
            );
          })}
        </div>

      </div>
    </section>
  );
}
