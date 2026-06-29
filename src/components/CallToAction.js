import { Link } from "react-router-dom";
import "./CallToAction.css";

export default function CallToAction() {
  return (
    <section className="cta" aria-labelledby="cta-heading">
      <div className="cta__inner">
        <div className="cta__text">
          <p className="cta__eyebrow" aria-label="Location: Chicago, Illinois">
            Chicago, IL
          </p>
          <h1 id="cta-heading" className="cta__title">
            Little Lemon
          </h1>
          <p className="cta__subtitle">
            A family-owned Mediterranean restaurant focused on traditional
            recipes served with a modern twist.
          </p>
          <Link
            to="/reservations"
            className="cta__btn"
            aria-label="Reserve a table at Little Lemon"
          >
            Reserve a Table
          </Link>
        </div>
        <div
          className="cta__image"
          role="img"
          aria-label="Little Lemon restaurant dish presentation"
        >
          <div className="cta__img-placeholder" aria-hidden="true">🍽️</div>
        </div>
      </div>
    </section>
  );
}
