import "../styles/whatsapp.css";

function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/918137001471"
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-btn"
      aria-label="Chat on WhatsApp"
    >
      <img
        src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg"
        alt="WhatsApp"
      />
    </a>
  );
}

export default WhatsAppButton;