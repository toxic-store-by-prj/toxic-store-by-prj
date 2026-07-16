import "../styles/contact.css";

function ContactSection() {
  return (
    <section className="contact-section">

      <div className="contact-heading">
        <h2>CONTACT US</h2>
        <p>TOXIC STORE BY PRJ • STYLE BEYOND FASHION</p>
      </div>

      <div className="contact-card">
        <h3>📍 STORE ADDRESS</h3>

        <p>
          TC 16, Medical College P O
          <br />
          1883-2, Poonthi Road
          <br />
          Bank Colony Junction
          <br />
          Kumarapuram
          <br />
          Thiruvananthapuram, Kerala - 695011
        </p>
      </div>

      <div className="contact-card">
        <h3>📞 CALL US</h3>

        <a href="tel:+918137001471">
          +91 8137001471
        </a>

        <br />
        <br />

        <a href="tel:+918301001471">
          +91 8301001471
        </a>
      </div>

      <div className="contact-card">
        <h3>💬 WHATSAPP</h3>

        <p>Need help? Chat with us instantly.</p>

        <a
          href="https://wa.me/918137001471"
          target="_blank"
          rel="noreferrer"
          className="contact-btn"
        >
          CHAT NOW
        </a>
      </div>

      <div className="contact-card">
        <h3>📷 INSTAGRAM</h3>

        <p>@toxic_by_prj</p>

        <a
          href="https://instagram.com/toxic_by_prj"
          target="_blank"
          rel="noreferrer"
          className="contact-btn"
        >
          FOLLOW US
        </a>
      </div>

      <div className="contact-card">
        <h3>🗺 STORE LOCATION</h3>

        <iframe
          title="TOXIC STORE BY PRJ Location"
          src="https://www.google.com/maps?q=TC16%20Medical%20College%20PO%20Kumarapuram%20Trivandrum&output=embed"
          loading="lazy"
          width="100%"
          height="300"
          style={{
            border: 0,
            borderRadius: "12px",
          }}
          allowFullScreen
        />
      </div>

    </section>
  );
}

export default ContactSection;