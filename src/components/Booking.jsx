
import { useState } from 'react';
import { isSlotAvailable } from '../utils/booking';

const services = [
  { name: 'Deep Facial Cleansing', duration: 60, price: 3500 },
  { name: 'Hydrating Facial', duration: 45, price: 3000 },
  { name: 'Brow Styling', duration: 30, price: 1500 },
  { name: 'Lash Lift', duration: 50, price: 2800 }
];

const employees = [
  { id: 1, name: 'Sofia' },
  { id: 2, name: 'Isabella' },
  { id: 3, name: 'Emma' }
];

const timeSlots = [
  '09:00',
  '10:00',
  '11:00',
  '12:00',
  '13:00',
  '14:00',
  '15:00',
  '16:00'
];

function getTodayDate() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const day = String(today.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
}

function Booking() {
  const [service, setService] = useState('');
  const [employee, setEmployee] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [reservations, setReservations] = useState([]);
  const [confirmation, setConfirmation] = useState('');

  const availableSlots = timeSlots.filter((slot) =>
    isSlotAvailable(reservations, Number(employee), date, slot)
  );

  function handleSubmit(event) {
    event.preventDefault();

    if (!service || !employee || !date || !time ||
        !customerName.trim() || !customerEmail.trim()) {
      setConfirmation('Please complete all fields.');
      return;
    }

    if (!isSlotAvailable(reservations, Number(employee), date, time)) {
      setConfirmation('This time is no longer available. Please choose another.');
      return;
    }

    const newReservation = {
      id: Date.now(),
      service,
      employeeId: Number(employee),
      date,
      time,
      customerName,
      customerEmail,
      status: 'confirmed'
    };

    setReservations((previous) => [...previous, newReservation]);
    setConfirmation(
      `Thank you, ${customerName}! Your appointment is confirmed for ${date} at ${time}.`
    );

    setTime('');
  }

  return (
    <section className="booking-section" id="booking">
      <div className="booking-heading">
        <span className="section-label">YOUR MOMENT STARTS HERE</span>
        <h2>Book an Appointment</h2>
        <p>Choose your treatment and find a time that works for you.</p>
      </div>

      <form className="booking-form" onSubmit={handleSubmit}>
        <div className="booking-field">
          <label htmlFor="customerName">Your name</label>
          <input
            id="customerName"
            type="text"
            placeholder="Enter your full name"
            value={customerName}
            onChange={(event) => setCustomerName(event.target.value)}
            required
          />
        </div>

        <div className="booking-field">
          <label htmlFor="customerEmail">Email address</label>
          <input
            id="customerEmail"
            type="email"
            placeholder="Enter your email"
            value={customerEmail}
            onChange={(event) => setCustomerEmail(event.target.value)}
            required
          />
        </div>

        <div className="booking-field">
          <label htmlFor="service">Choose a service</label>
          <select
            id="service"
            value={service}
            onChange={(event) => setService(event.target.value)}
            required
          >
            <option value="">Select a treatment</option>
            {services.map((item) => (
              <option key={item.name} value={item.name}>
                {item.name} — {item.price.toLocaleString('sr-RS')} RSD
              </option>
            ))}
          </select>
        </div>

        <div className="booking-field">
          <label htmlFor="employee">Choose a specialist</label>
          <select
            id="employee"
            value={employee}
            onChange={(event) => {
              setEmployee(event.target.value);
              setTime('');
              setConfirmation('');
            }}
            required
          >
            <option value="">Select a specialist</option>
            {employees.map((person) => (
              <option key={person.id} value={person.id}>
                {person.name}
              </option>
            ))}
          </select>
        </div>

        <div className="booking-field">
          <label htmlFor="date">Choose a date</label>
          <input
            id="date"
            type="date"
            min={getTodayDate()}
            value={date}
            onChange={(event) => {
              setDate(event.target.value);
              setTime('');
              setConfirmation('');
            }}
            required
          />
        </div>

        <div className="booking-field">
          <label htmlFor="time">Available time</label>
          <select
            id="time"
            value={time}
            onChange={(event) => setTime(event.target.value)}
            disabled={!employee || !date}
            required
          >
            <option value="">Select a time</option>
            {availableSlots.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
        </div>

        <button type="submit" className="booking-submit">
          Confirm appointment <span>→</span>
        </button>

        {confirmation && (
          <p className="booking-confirmation" role="status">
            {confirmation}
          </p>
        )}
      </form>
    </section>
  );
}

export default Booking;
