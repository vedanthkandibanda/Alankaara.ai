
import { Monitor, ArrowRight } from 'lucide-react';

const sizes = [
  {
    size: '32"',
    name: 'Compact Display',
    use: 'Ideal for small boutiques and compact retail spaces.',
    className: 'screen-32'
  },
  {
    size: '43"',
    name: 'Versatile Display',
    use: 'A balanced option for boutiques and medium-sized showrooms.',
    className: 'screen-43',
    popular: true
  },
  {
    size: '55"',
    name: 'Large Display',
    use: 'Designed for spacious showrooms and premium retail environments.',
    className: 'screen-55'
  }
];

export default function ScreenSizes() {
  return (
    <section className="screen-sizes-section" id="sizes">
      <div className="container">

        <div className="product-heading">
          <span className="section-label">FIND YOUR PERFECT FIT</span>
          <h2>
            The Right Size for
            <span> Every Showroom.</span>
          </h2>
          <p>
            Explore three display sizes designed to suit different
            retail spaces and customer experiences.
          </p>
        </div>

        <div className="screen-sizes-grid">
          {sizes.map((item) => (
            <article className="screen-size-card" key={item.size}>

              {item.popular && (
                <span className="size-popular">VERSATILE CHOICE</span>
              )}

              <div className="screen-illustration">
                <div className={`screen-mockup ${item.className}`}>
                  <div className="screen-display">
                    <Monitor size={30} strokeWidth={1} />
                    <span>ALANKAARA</span>
                  </div>
                  <div className="screen-base"></div>
                </div>
              </div>

              <div className="screen-size-content">
                <span className="section-label">AVAILABLE SIZE</span>
                <h3>{item.size}</h3>
                <h4>{item.name}</h4>
                <p>{item.use}</p>

                <a href="#enquiry" className="size-link">
                  Enquire for this size <ArrowRight size={15} />
                </a>
              </div>

            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
