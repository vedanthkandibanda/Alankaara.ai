
import { useState } from 'react';
import {
  Monitor,
  PanelsTopLeft,
  Check,
  ArrowRight,
  MessageCircle,
  Sparkles
} from 'lucide-react';

const screenTypes = ['Capacitive', 'IR'];
const mountingTypes = ['Wall Mount', 'Standee'];
const screenSizes = ['32 inch', '43 inch', '55 inch'];

const variants = screenTypes.flatMap((screen) =>
  mountingTypes.flatMap((mounting) =>
    screenSizes.map((size) => ({
      id: `${screen}-${mounting}-${size}`,
      screen,
      mounting,
      size
    }))
  )
);

export default function VariantSelector() {
  const [screen, setScreen] = useState('');
  const [mounting, setMounting] = useState('');
  const [size, setSize] = useState('');
  const [quantity, setQuantity] = useState('1');

  const [name, setName] = useState('');
  const [business, setBusiness] = useState('');
  const [city, setCity] = useState('');
  const [message, setMessage] = useState('');

  const [errors, setErrors] = useState({});

  const selectVariant = (variant) => {
    setScreen(variant.screen);
    setMounting(variant.mounting);
    setSize(variant.size);
    setErrors({});

    document.getElementById('enquiry-form')?.scrollIntoView({
      behavior: 'smooth',
      block: 'center'
    });
  };

  const validateForm = () => {
    const newErrors = {};

    if (!screen) newErrors.screen = 'Select a screen type.';
    if (!mounting) newErrors.mounting = 'Select a mounting type.';
    if (!size) newErrors.size = 'Select a screen size.';
    if (!name.trim()) newErrors.name = 'Enter your name.';
    if (!business.trim()) newErrors.business = 'Enter your business name.';
    if (!city.trim()) newErrors.city = 'Enter your city.';

    if (!quantity || !Number.isInteger(Number(quantity)) || Number(quantity) < 1) {
      newErrors.quantity = 'Enter a valid quantity.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const sendWhatsAppEnquiry = (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    // Replace with your WhatsApp number including country code.
    const whatsappNumber = '919849923508';

    const whatsappMessage = `
Hi Alankaara.ai,

I'm interested in your AI Virtual Try-On machine.

Product Requirements:
Screen Type: ${screen} Touch
Mounting Type: ${mounting}
Screen Size: ${size}
Quantity: ${quantity}

Customer Details:
Name: ${name.trim()}
Business: ${business.trim()}
City: ${city.trim()}

Additional Message: ${message.trim() || 'Not provided'}

Please share the quotation and further details.

Thank you.
    `.trim();

    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

    window.open(whatsappURL, '_blank', 'noopener,noreferrer');
  };

  return (
    <section className="variant-section" id="enquiry">
      <div className="container">

        <div className="product-heading">
          <span className="section-label">YOUR SHOWROOM, YOUR CHOICE</span>
          <h2>
            Find Your Perfect
            <span> Configuration.</span>
          </h2>
          <p>
            Select your preferred screen technology, installation type
            and display size. Get a customised quotation for your business.
          </p>
        </div>

        <div className="variant-count">
          <Sparkles size={16} />
          <span>12 AVAILABLE CONFIGURATIONS</span>
        </div>

        <div className="variant-grid">
          {variants.map((variant, index) => {
            const isSelected =
              screen === variant.screen &&
              mounting === variant.mounting &&
              size === variant.size;

            return (
              <article
                className={`variant-card ${isSelected ? 'selected' : ''}`}
                key={variant.id}
              >
                <div className="variant-card-top">
                  <span>CONFIGURATION {String(index + 1).padStart(2, '0')}</span>
                  {isSelected && <Check size={18} />}
                </div>

                <div className="variant-product-icon">
                  <Monitor size={32} strokeWidth={1.3} />
                </div>

                <h3>{variant.size}</h3>

                <div className="variant-details">
                  <span>{variant.screen} Touch</span>
                  <span>{variant.mounting}</span>
                </div>

                <button
                  type="button"
                  className={isSelected ? 'variant-selected-btn' : 'variant-select-btn'}
                  onClick={() => selectVariant(variant)}
                >
                  {isSelected ? 'Selected' : 'Select this'}
                  {isSelected ? <Check size={15} /> : <ArrowRight size={15} />}
                </button>
              </article>
            );
          })}
        </div>

        <div className="enquiry-layout" id="enquiry-form">

          <div className="enquiry-intro">
            <span className="section-label">LET'S CONNECT</span>
            <h2>
              Bring the Future of Fashion
              <span> to Your Showroom.</span>
            </h2>
            <p>
              Share your requirements with us. Our team will connect
              with you to discuss the right virtual try-on solution
              for your business.
            </p>

            <div className="enquiry-points">
              <div><Check size={17} /> Personalised product quotation</div>
              <div><Check size={17} /> Configuration guidance</div>
              <div><Check size={17} /> Installation assistance</div>
            </div>
          </div>

          <form className="enquiry-form" onSubmit={sendWhatsAppEnquiry} noValidate>
            <div className="form-heading">
              <h3>Request a Quotation</h3>
              <p>Tell us what you're looking for.</p>
            </div>

            <div className="form-group">
              <label>Screen Type *</label>
              <div className="form-options">
                {screenTypes.map((item) => (
                  <button
                    type="button"
                    key={item}
                    className={screen === item ? 'option-btn active' : 'option-btn'}
                    onClick={() => {
                      setScreen(item);
                      setErrors((prev) => ({ ...prev, screen: '' }));
                    }}
                  >
                    {item}
                    {screen === item && <Check size={15} />}
                  </button>
                ))}
              </div>
              {errors.screen && <small className="form-error">{errors.screen}</small>}
            </div>

            <div className="form-group">
              <label>Mounting Type *</label>
              <div className="form-options">
                {mountingTypes.map((item) => (
                  <button
                    type="button"
                    key={item}
                    className={mounting === item ? 'option-btn active' : 'option-btn'}
                    onClick={() => {
                      setMounting(item);
                      setErrors((prev) => ({ ...prev, mounting: '' }));
                    }}
                  >
                    {item}
                    {mounting === item && <Check size={15} />}
                  </button>
                ))}
              </div>
              {errors.mounting && <small className="form-error">{errors.mounting}</small>}
            </div>

            <div className="form-group">
              <label>Screen Size *</label>
              <div className="form-options">
                {screenSizes.map((item) => (
                  <button
                    type="button"
                    key={item}
                    className={size === item ? 'option-btn active' : 'option-btn'}
                    onClick={() => {
                      setSize(item);
                      setErrors((prev) => ({ ...prev, size: '' }));
                    }}
                  >
                    {item}
                    {size === item && <Check size={15} />}
                  </button>
                ))}
              </div>
              {errors.size && <small className="form-error">{errors.size}</small>}
            </div>

            <div className="form-group">
              <label htmlFor="quantity">Quantity *</label>
              <input
                id="quantity"
                type="number"
                min="1"
                step="1"
                value={quantity}
                onChange={(e) => {
                  setQuantity(e.target.value);
                  setErrors((prev) => ({ ...prev, quantity: '' }));
                }}
                className="form-input"
              />
              {errors.quantity && <small className="form-error">{errors.quantity}</small>}
            </div>

            <div className="form-divider"></div>

            <div className="form-group">
              <label htmlFor="customer-name">Your Name *</label>
              <input
                id="customer-name"
                type="text"
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  setErrors((prev) => ({ ...prev, name: '' }));
                }}
                className="form-input"
              />
              {errors.name && <small className="form-error">{errors.name}</small>}
            </div>

            <div className="form-group">
              <label htmlFor="business-name">Shop / Business Name *</label>
              <input
                id="business-name"
                type="text"
                placeholder="Enter your shop or business name"
                value={business}
                onChange={(e) => {
                  setBusiness(e.target.value);
                  setErrors((prev) => ({ ...prev, business: '' }));
                }}
                className="form-input"
              />
              {errors.business && <small className="form-error">{errors.business}</small>}
            </div>

            <div className="form-group">
              <label htmlFor="customer-city">City *</label>
              <input
                id="customer-city"
                type="text"
                placeholder="Enter your city"
                value={city}
                onChange={(e) => {
                  setCity(e.target.value);
                  setErrors((prev) => ({ ...prev, city: '' }));
                }}
                className="form-input"
              />
              {errors.city && <small className="form-error">{errors.city}</small>}
            </div>

            <div className="form-group">
              <label htmlFor="customer-message">Additional Message (Optional)</label>
              <textarea
                id="customer-message"
                rows="3"
                placeholder="Tell us more about your requirements..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="form-input form-textarea"
              />
            </div>

            <button type="submit" className="enquiry-submit">
              <MessageCircle size={18} />
              Send Requirement on WhatsApp
            </button>

            <p className="form-privacy">
              Your enquiry will open directly in WhatsApp.
            </p>
          </form>

        </div>
      </div>
    </section>
  );
}
