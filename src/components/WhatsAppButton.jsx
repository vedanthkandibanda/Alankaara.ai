
import { MessageCircle } from 'lucide-react';

export default function WhatsAppButton() {
  const whatsappNumber = '919849923508';

  return (
    <a
      href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
        'Hi Alankaara.ai, I would like to know more about your AI Virtual Try-On machines.'
      )}`}
      className="floating-whatsapp"
      target="_blank"
      rel="noreferrer"
      aria-label="Contact Alankaara.ai on WhatsApp"
    >
      <MessageCircle size={25} />
      <span>Chat with us</span>
    </a>
  );
}
