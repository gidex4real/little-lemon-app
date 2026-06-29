import { Link } from "react-router-dom";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__brand">
          <span className="footer__lemon" aria-hidden="true">🍋</span>
          <span className="footer__name">Little Lemon</span>
        </div>

        <div className="footer__cols">
          <nav className="footer__col" aria-label="Doormat navigation">
            <h4 className="footer__col-heading">Navigation</h4>
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/menu">Menu</Link>
            <Link to="/reservations">Reservations</Link>
            <Link to="/order">Order Online</Link>
          </nav>

          <address className="footer__col">
            <h4 className="footer__col-heading">Contact</h4>
            <p>123 W Michigan Ave</p>
            <p>Chicago, IL 60601</p>
            <p>(312) 555-0101</p>
            <a href="mailto:hello@littlelemon.com">hello@littlelemon.com</a>
          </address>

          <div className="footer__col">
            <h4 className="footer__col-heading">Social Media</h4>
            <a href="https://facebook.com" target="_blank" rel="noreferrer">Facebook</a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer">Twitter</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
