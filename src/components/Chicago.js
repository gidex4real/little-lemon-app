import "./Chicago.css";

export default function Chicago() {
  return (
    <section className="chicago" aria-labelledby="chicago-heading">
      <div className="chicago__inner">
        <div className="chicago__text">
          <p className="chicago__eyebrow" aria-hidden="true">Our story</p>
          <h2 id="chicago-heading" className="chicago__title">
            Little Lemon
          </h2>
          <h3 className="chicago__subtitle">Chicago</h3>
          <p className="chicago__body">
            Little Lemon is owned by two Italian brothers, Mario and Adrian,
            who moved to the United States to pursue their shared dream of
            owning a restaurant. To craft the menu, Mario relies on family
            recipes and his experience as a chef in Italy. Adrian does all the
            marketing for the restaurant and is always coming up with new ways
            to promote their business.
          </p>
        </div>
        <div
          className="chicago__images"
          role="img"
          aria-label="Photos of Little Lemon chefs and restaurant"
        >
          <div className="chicago__img chicago__img--back" aria-hidden="true">
            👨‍🍳
          </div>
          <div className="chicago__img chicago__img--front" aria-hidden="true">
            🍋
          </div>
        </div>
      </div>
    </section>
  );
}
