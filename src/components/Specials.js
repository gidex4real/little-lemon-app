import { Link } from "react-router-dom";
import specials from "../data/specials";
import "./Specials.css";

function SpecialCard({ item }) {
  return (
    <article
      className="special-card"
      aria-label={`${item.name} — ${item.price}`}
    >
      <div
        className="special-card__img"
        role="img"
        aria-label={`Photo of ${item.name}`}
      >
        {item.emoji}
      </div>
      <div className="special-card__body">
        <div className="special-card__header">
          <h3 className="special-card__name">{item.name}</h3>
          <span
            className="special-card__price"
            aria-label={`Price: ${item.price}`}
          >
            {item.price}
          </span>
        </div>
        <p className="special-card__desc">{item.description}</p>
        <Link
          to="/order"
          className="special-card__link"
          aria-label={`Order ${item.name} for delivery`}
        >
          Order a delivery →
        </Link>
      </div>
    </article>
  );
}

export default function Specials() {
  return (
    <section className="specials" aria-labelledby="specials-heading">
      <div className="specials__inner">
        <div className="specials__header">
          <div>
            <p className="specials__eyebrow" aria-hidden="true">This week</p>
            <h2 id="specials-heading" className="specials__title">
              Our Specials
            </h2>
          </div>
          <Link
            to="/menu"
            className="specials__menu-btn"
            aria-label="View our full online menu"
          >
            Online Menu
          </Link>
        </div>

        <ul
          className="specials__grid"
          aria-label="Weekly specials list"
          role="list"
        >
          {specials.map((item) => (
            <li key={item.id} role="listitem" style={{ listStyle: "none" }}>
              <SpecialCard item={item} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
