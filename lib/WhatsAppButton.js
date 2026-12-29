import site from './site';

// Shown only when content/site.json has a valid number (country code first, digits only).
export default function WhatsAppButton() {
  const number = site.whatsapp || '';
  if (!/^[1-9]\d{6,14}$/.test(number)) return null;
  const message = site.whatsappMessage ? `?text=${encodeURIComponent(site.whatsappMessage)}` : '';
  return (
    <a
      href={`https://wa.me/${number}${message}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      style={{
        position: 'fixed', right: 16, bottom: 16, zIndex: 50, display: 'flex', alignItems: 'center',
        minHeight: 48, padding: '0 18px', borderRadius: 99, background: '#075e54', color: '#fff',
        font: '600 15px/1 system-ui, sans-serif', textDecoration: 'none', boxShadow: '0 4px 14px #0004',
      }}
    >
      WhatsApp
    </a>
  );
}
