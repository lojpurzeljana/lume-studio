
const services = [
  {
    number: '01',
    name: 'Deep Facial Cleansing',
    description: 'A refreshing treatment designed to cleanse and renew your skin.',
    duration: '60 min',
    price: '3.500 RSD'
  },
  {
    number: '02',
    name: 'Hydrating Facial',
    description: 'Deep hydration for soft, radiant and healthy-looking skin.',
    duration: '45 min',
    price: '3.000 RSD'
  },
  {
    number: '03',
    name: 'Brow Styling',
    description: 'Professional eyebrow shaping for a naturally defined look.',
    duration: '30 min',
    price: '1.500 RSD'
  },
  {
    number: '04',
    name: 'Lash Lift',
    description: 'A gentle treatment that enhances your natural lashes.',
    duration: '50 min',
    price: '2.800 RSD'
  }
];

function Services() {
  return (
    <section className="services-section" id="services">
      <div className="services-heading">
        <span className="section-label">WHAT WE OFFER</span>
        <h2>Our Services</h2>
        <p>
          Thoughtful treatments, personalized care
          and a moment just for you.
        </p>
      </div>

      <div className="services-list">
        {services.map((service) => (
          <article className="service-card" key={service.number}>
            <span className="service-number">{service.number}</span>

            <div className="service-info">
              <h3>{service.name}</h3>
              <p>{service.description}</p>
            </div>

            <div className="service-details">
              <span>{service.duration}</span>
              <strong>{service.price}</strong>
            </div>

            <a href="#booking" className="service-link">
              Book now <span>↗</span>
            </a>
          </article>
        ))}
      </div>

      <div className="services-bottom">
        <span>01 — 04</span>
        <span>BEAUTY IS IN THE DETAILS</span>
      </div>
    </section>
  );
}

export default Services;
