import { useState } from "react";
import { Link } from "react-router-dom";
import menu from "../data/menu";
import "./MenuPage.css";

const categories = Object.keys(menu);

export default function MenuPage() {
  const [active, setActive] = useState("All");
  const tabs = ["All", ...categories];

  const items = active === "All"
    ? Object.values(menu).flat()
    : menu[active] || [];

  return (
    <main id="main-content">
      <section className="menu-hero">
        <div className="menu-hero__inner">
          <p className="menu-hero__eyebrow">Fresh daily</p>
          <h1 className="menu-hero__title">Our Menu</h1>
          <p className="menu-hero__sub">Mediterranean classics with a Chicago twist.</p>
        </div>
      </section>

      <section className="menu-body">
        <div className="menu-body__inner">
          {/* Category tabs */}
          <div className="menu-tabs" role="tablist" aria-label="Menu categories">
            {tabs.map((t) => (
              <button
                key={t}
                role="tab"
                aria-selected={active === t}
                className={"menu-tab" + (active === t ? " menu-tab--active" : "")}
                onClick={() => setActive(t)}
              >
                {t}
              </button>
            ))}
          </div>

          {/* Items grid */}
          <div className="menu-grid">
            {items.map((item) => (
              <article key={item.id} className="menu-card">
                <div className="menu-card__emoji" aria-hidden="true">{item.emoji}</div>
                <div className="menu-card__body">
                  <div className="menu-card__top">
                    <h3 className="menu-card__name">{item.name}</h3>
                    <span className="menu-card__price">${item.price.toFixed(2)}</span>
                  </div>
                  <p className="menu-card__desc">{item.desc}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="menu-order-cta">
            <p>Fancy dining in? We deliver too.</p>
            <Link to="/order" className="menu-order-btn">Order Online</Link>
            <Link to="/reservations" className="menu-reserve-btn">Reserve a Table</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
