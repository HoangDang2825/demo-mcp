import './App.css';

function App() {
  return (
    <div className="page">
      <header className="top-nav">
        <nav className="nav-inner">
          <div className="nav-left">
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#services">Services</a>
          </div>
          <div className="nav-brand">Tessa Morgan</div>
          <div className="nav-right">
            <a href="#portfolio">Portfolio</a>
            <a href="#blog">Blog</a>
            <a href="#contact">Contact</a>
          </div>
        </nav>
      </header>

      <section id="home" className="hero">
        <img
          src="https://www.figma.com/api/mcp/asset/cd762b5a-e6d3-4844-a62e-55200a2ebb24"
          alt="Wedding couple"
        />
      </section>

      <section id="contact" className="intro">
        <p className="eyebrow">Contact</p>
        <h1>Get In Touch</h1>
      </section>

      <section className="contact-grid">
        <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
          <label htmlFor="name">Your Name</label>
          <input id="name" type="text" />

          <label htmlFor="phone">Contact Number</label>
          <input id="phone" type="tel" />

          <label htmlFor="date">Wedding / Event Date</label>
          <input id="date" type="text" />

          <label htmlFor="message">Tell me about yourself / event plan</label>
          <textarea id="message" rows="6" />

          <button type="submit">Submit</button>
        </form>
        <div className="form-image-wrap">
          <img
            src="https://www.figma.com/api/mcp/asset/3f4356e4-b36b-4fd8-9fd3-99d9899d170c"
            alt="Bride portrait"
          />
        </div>
      </section>

      <section className="quote-section">
        <p className="script">Enquire Now!</p>
        <p className="quote">
          "You will never know the value of a moment until it becomes a memory."
        </p>
      </section>

      <section className="contact-highlight">
        <div className="highlight-image">
          <img
            src="https://www.figma.com/api/mcp/asset/9a6ac8f4-e801-47eb-88d7-6c112d5f48c2"
            alt="Floral decor"
          />
        </div>
        <div className="highlight-card">
          <div className="item">
            <h3>Email</h3>
            <p>contact@TessaMorgan.xyz</p>
          </div>
          <div className="item">
            <h3>Address</h3>
            <p>5396 North Reese Avenue, Fresno CA 93722</p>
          </div>
          <div className="item">
            <h3>Contact</h3>
            <p>+1 901 247 5467</p>
          </div>
        </div>
      </section>

      <footer className="footer">
        <nav className="footer-nav">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <span className="footer-brand">Tessa Morgan</span>
          <a href="#portfolio">Portfolio</a>
          <a href="#blog">Blog</a>
          <a href="#contact">Contact</a>
        </nav>
        <p className="footer-desc">
          Lorem ipsum dolor sit amet consectetur. Morbi volut tempus posuere
          viverra massa fames sed. Dignissim urisus et ac egestas dignissim.
        </p>
        <p className="copyright">Copyright 2024 All Rights Reserved</p>
      </footer>
    </div>
  );
}

export default App;
