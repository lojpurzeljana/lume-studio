



function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="footer-main">

        <div className="footer-brand">
          <h2>LUMÉ</h2>
          <span>STUDIO</span>
          <p>
            A little time for yourself.
            A beautiful feeling that lasts.
          </p>

          <div className="footer-socials">
            <a href="https://instagram.com" target="_blank" rel="noreferrer">
              Instagram
            </a>
          </div>
        </div>

        <div className="footer-column">
          <h3>EXPLORE</h3>
          <a href="#home">Home</a>
          <a href="#services">Our services</a>
          <a href="#about">About us</a>
          <a href="#booking">Book an appointment</a>
        </div>

        <div className="footer-column">
          <h3>CONTACT</h3>
          <p>Novi Sad, Serbia</p>
          <p>+381 60 123 4567</p>
          <p>hello@lumestudio.rs</p>
        </div>

        <div className="footer-column">
          <h3>WORKING HOURS</h3>
          <p>Monday – Friday</p>
          <strong>09:00 – 17:00</strong>
          <p>Saturday – Sunday</p>
          <strong>Closed</strong>
        </div>

      </div>

      <div className="footer-bottom">
        <span>© 2026 LUMÉ STUDIO. ALL RIGHTS RESERVED.</span>
        <span>MADE WITH CARE.</span>
      </div>
    </footer>
  );
}

export default Footer;
