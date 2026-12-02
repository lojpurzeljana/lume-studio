
function About() {
  return (
    <section className="about-section" id="about">

      <div className="about-image">
        <img
          src="https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&w=1200&q=85"
          alt="Relaxing beauty treatment room"
        />
        <span className="about-image-label">
          THE ART OF SELFCARE
        </span>
      </div>

      <div className="about-content">
        <span className="section-label">
          A LITTLE ABOUT US
        </span>

        <h2>
          Beauty begins
          <br />
          with <em>feeling good.</em>
        </h2>

        <p>
          At LUMÉ Studio, we believe that beauty is more
          than appearance. It is about confidence,
          balance and taking time for yourself.
        </p>

        <p>
          Our approach combines personalized treatments,
          thoughtful care and a peaceful atmosphere
          designed to make every visit special.
        </p>

        <a href="#services" className="about-link">
          DISCOVER OUR SERVICES <span>→</span>
        </a>

        <div className="about-signature">
          LUMÉ STUDIO
        </div>
      </div>

    </section>
  );
}

export default About;
