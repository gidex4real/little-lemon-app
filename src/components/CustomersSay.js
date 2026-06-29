import "./CustomersSay.css";

const testimonials = [
  { id: 1, name: "Sarah M.", rating: 5, review: "Absolutely amazing food! The Greek salad is the best I've had outside of Greece. Will definitely be back.", avatar: "SM" },
  { id: 2, name: "James K.", rating: 5, review: "The lemon dessert is out of this world. Great atmosphere, friendly staff, and prompt service.", avatar: "JK" },
  { id: 3, name: "Priya R.", rating: 4, review: "Lovely Mediterranean flavours with a modern twist. The bruschetta was a perfect starter.", avatar: "PR" },
  { id: 4, name: "Tom W.",  rating: 5, review: "Hidden gem in Chicago! Everything we ordered was fresh and delicious. Booking was quick and easy.", avatar: "TW" },
];

function Stars({ rating }) {
  return (
    <div
      className="stars"
      role="img"
      aria-label={`Rated ${rating} out of 5 stars`}
    >
      {[1, 2, 3, 4, 5].map((n) => (
        <span
          key={n}
          className={n <= rating ? "star star--filled" : "star"}
          aria-hidden="true"
        >
          ★
        </span>
      ))}
    </div>
  );
}

function TestimonialCard({ item }) {
  return (
    <article
      className="testimonial-card"
      aria-label={`Review by ${item.name}`}
    >
      <Stars rating={item.rating} />
      <blockquote className="testimonial-card__review">
        <p>"{item.review}"</p>
      </blockquote>
      <footer className="testimonial-card__footer">
        <div
          className="testimonial-card__avatar"
          aria-hidden="true"
          role="img"
          aria-label={`Avatar for ${item.name}`}
        >
          {item.avatar}
        </div>
        <cite className="testimonial-card__name">{item.name}</cite>
      </footer>
    </article>
  );
}

export default function CustomersSay() {
  return (
    <section className="customers-say" aria-labelledby="testimonials-heading">
      <div className="customers-say__inner">
        <p className="customers-say__eyebrow" aria-hidden="true">
          What our customers say
        </p>
        <h2 id="testimonials-heading" className="customers-say__title">
          Testimonials
        </h2>
        <ul
          className="customers-say__grid"
          role="list"
          aria-label="Customer reviews"
        >
          {testimonials.map((item) => (
            <li key={item.id} role="listitem" style={{ listStyle: "none" }}>
              <TestimonialCard item={item} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
