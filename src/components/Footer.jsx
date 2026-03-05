import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-brand">
          <h3>CS — Ticket System</h3>
          <p>
            A modern customer support platform to track, manage, and resolve
            tickets efficiently. Keep your team organised and your customers
            satisfied — all in one place.
          </p>
        </div>

        <div className="footer-col">
          <h4>Company</h4>
          <ul>
            <li><a href="#">About Us</a></li>
            <li><a href="#">Our Mission</a></li>
            <li><a href="#">Contact Sales</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Services</h4>
          <ul>
            <li><a href="#">Products &amp; Services</a></li>
            <li><a href="#">Customer Stories</a></li>
            <li><a href="#">Download Apps</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Information</h4>
          <ul>
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#">Terms &amp; Conditions</a></li>
            <li><a href="#">Join Us</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Social Links</h4>
          <ul>
            <li><a href="#">𝕏 @CS — Ticket System</a></li>
            <li><a href="#">▶ @CS — Ticket System</a></li>
            <li><a href="#">f @CS — Ticket System</a></li>
            <li><a href="#">✉ support@cst.com</a></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2025 CS — Ticket System. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
