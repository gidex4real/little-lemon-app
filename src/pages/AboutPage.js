import { Link } from "react-router-dom";
import Chicago from "../components/Chicago";
import "./AboutPage.css";

const team = [
  { initials: "MA", name: "Mario Rossi", role: "Head Chef & Co-founder", bio: "Mario trained in Naples and Bologna before moving to Chicago in 2010. His philosophy is simple: let the ingredients speak." },
  { initials: "AR", name: "Adrian Rossi", role: "General Manager & Co-founder", bio: "Adrian handles front-of-house and marketing. He believes great hospitality is as important as great food." },
  { initials: "SC", name: "Sofia Caruso", role: "Sous Chef", bio: "Sofia joined Little Lemon in 2015. She specialises in seasonal specials and our award-winning desserts." },
];

export default function AboutPage() {
  return (
    <main id="main-content">
      {/* Hero */}
      <section className="about-hero">
        <div className="about-hero__inner">
          <p className="about-hero__eyebrow">Est. 2010 · Chicago, IL</p>
          <h1 className="about-hero__title">Our Story</h1>
          <p className="about-hero__sub">
            Two brothers from Italy. One shared dream. A little lemon.
          </p>
        </div>
      </section>

      {/* Reuse Chicago component for the story section */}
      <Chicago />

      {/* Values */}
      <section className="values">
        <div className="values__inner">
          <h2 className="values__title">What we believe in</h2>
          <div className="values__grid">
            {[
              { icon: "🌿", label: "Fresh ingredients", desc: "We source produce daily from Chicago's Green City Market and local farms." },
              { icon: "👨‍👩‍👧‍👦", label: "Family traditions", desc: "Every recipe carries a memory — from Nonna's kitchen in Napoli to your table." },
              { icon: "🤝", label: "Community first", desc: "We sponsor neighbourhood events and donate surplus food to local shelters." },
              { icon: "♻️", label: "Sustainability", desc: "Zero single-use plastic. Compostable packaging. Solar-powered kitchen by 2026." },
            ].map((v) => (
              <div key={v.label} className="values__card">
                <span className="values__icon" aria-hidden="true">{v.icon}</span>
                <h3 className="values__card-title">{v.label}</h3>
                <p className="values__card-desc">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="team">
        <div className="team__inner">
          <h2 className="team__title">Meet the team</h2>
          <div className="team__grid">
            {team.map((m) => (
              <div key={m.name} className="team__card">
                <div className="team__avatar" aria-hidden="true">{m.initials}</div>
                <h3 className="team__name">{m.name}</h3>
                <p className="team__role">{m.role}</p>
                <p className="team__bio">{m.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="about-cta">
        <div className="about-cta__inner">
          <h2>Come dine with us</h2>
          <p>Experience the warmth of an Italian family table in the heart of Chicago.</p>
          <Link to="/reservations" className="about-cta__btn">Reserve a Table</Link>
        </div>
      </section>
    </main>
  );
}
