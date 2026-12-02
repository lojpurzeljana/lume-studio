
function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <span className="hero-label">
          BEAUTY · SKINCARE · SELFCARE
        </span>

        <h1>
          LUMÉ
          <br />
          Studio
        </h1>

        <p>Your beauty, our passion.</p>

        <a href="#booking" className="hero-button">
          Book an appointment
          <span>→</span>
        </a>

        <div className="hero-note">
          <span>01</span>
          <span>DISCOVER YOUR BEAUTY</span>
        </div>
      </div>

      <div className="hero-image">
        <img
          src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1400&q=85"
          alt="Elegant beauty salon interior"
        />
        <div className="image-caption">
          <span>YOUR MOMENT</span>
          <span>OF SELFCARE</span>
        </div>
      </div>
    </section>
  );
}

export default Hero;
