import './App.css';

function Header() {
  return (
    <header className="header">
      <div className="header-inner">
        <div className="logo">
          <span className="logo-icon">🍋</span>
          <span className="logo-text">Little Lemon</span>
        </div>
        <nav className="nav">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#menu">Menu</a>
          <a href="#reservations">Reservations</a>
          <a href="#contact">Contact</a>
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <p className="hero-eyebrow">Chicago, IL</p>
        <h1 className="hero-title">Little Lemon</h1>
        <p className="hero-subtitle">
          A family-owned Mediterranean restaurant focused on traditional recipes
          served with a modern twist.
        </p>
        <a href="#reservations" className="btn-primary">Reserve a Table</a>
      </div>
      <div className="hero-image">
        <div className="hero-img-placeholder">
          <span>🍽️</span>
        </div>
      </div>
    </section>
  );
}

const specials = [
  { emoji: '🥗', name: 'Greek Salad', price: '$12.99', desc: 'The famous greek salad of crispy lettuce, peppers, olives and our Chicago style feta cheese.' },
  { emoji: '🍞', name: 'Bruchetta', price: '$5.99', desc: 'Our Bruchetta is made from grilled bread that has been smeared with garlic and seasoned with salt and olive oil.' },
  { emoji: '🍰', name: 'Lemon Dessert', price: '$5.00', desc: "Everyone's favourite dessert! It's a delicious cake with a moist texture and a glaze of lemon juice." },
];

function Specials() {
  return (
    <section className="specials" id="menu">
      <div className="specials-header">
        <div>
          <p className="section-eyebrow">This week</p>
          <h2>Our Specials</h2>
        </div>
        <a href="#menu" className="btn-secondary">Online Menu</a>
      </div>
      <div className="specials-grid">
        {specials.map(item => (
          <div className="card" key={item.name}>
            <div className="card-img">{item.emoji}</div>
            <div className="card-body">
              <div className="card-title-row">
                <h3>{item.name}</h3>
                <span className="card-price">{item.price}</span>
              </div>
              <p className="card-desc">{item.desc}</p>
              <a href="#order" className="card-link">Order a delivery →</a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="about" id="about">
      <div className="about-text">
        <p className="section-eyebrow">Our story</p>
        <h2>Little Lemon</h2>
        <h3>Chicago</h3>
        <p>
          Little Lemon is owned by two Italian brothers, Mario and Adrian, who moved to the United States to pursue their shared dream of owning a restaurant. To craft the menu, Mario relies on family recipes and his experience as a chef in Italy. Adrian does all the marketing for the restaurant and is always coming up with new ways to promote their business.
        </p>
      </div>
      <div className="about-imgs">
        <div className="about-img about-img-back">👨‍🍳</div>
        <div className="about-img about-img-front">🍋</div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <span className="logo-icon">🍋</span>
          <span className="logo-text">Little Lemon</span>
        </div>
        <div className="footer-cols">
          <div>
            <h4>Doormat Navigation</h4>
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#menu">Menu</a>
            <a href="#reservations">Reservations</a>
            <a href="#contact">Order Online</a>
          </div>
          <div>
            <h4>Contact</h4>
            <p>123 W Michigan Ave</p>
            <p>Chicago, IL 60601</p>
            <p>(312) 555-0101</p>
            <p>hello@littlelemon.com</p>
          </div>
          <div>
            <h4>Social Media</h4>
            <a href="#social">Facebook</a>
            <a href="#social">Instagram</a>
            <a href="#social">Twitter</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function App() {
  return (
    <div className="App">
      <Header />
      <main>
        <Hero />
        <Specials />
        <About />
      </main>
      <Footer />
    </div>
  );
}

export default App;
