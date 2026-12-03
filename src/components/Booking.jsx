import { useState, useEffect } from 'react';
import { isSlotAvailable, isDateAllowed } from '../utils/booking';
import {
  getEmployees,
  getServices,
  createReservation,
  getReservations
} from '../services/api';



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
  const [services, setServices] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [service, setService] = useState('');
  const [employee, setEmployee] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [reservations, setReservations] = useState([]);
  const [confirmation, setConfirmation] = useState('');
    useEffect(() => {
  async function loadBookingData() {
    try {
      const [servicesData, employeesData, reservationsData] =
        await Promise.all([
          getServices(),
          getEmployees(),
          getReservations()
        ]);

      setServices(servicesData);
      setEmployees(employeesData);
      setReservations(reservationsData);

    } catch (error) {
      console.error('Failed to load booking data:', error);
      setConfirmation('Unable to load booking data. Please try again.');
    }
  }

  loadBookingData();
}, []);

  const availableSlots = timeSlots.filter((slot) =>
    isSlotAvailable(reservations, Number(employee), date, slot)
  );

  
async function handleSubmit(event) {
  event.preventDefault();

  if (
    !service ||
    !employee ||
    !date ||
    !time ||
    !customerName.trim() ||
    !customerEmail.trim()
  ) {
    setConfirmation('Please complete all fields.');
    return;
  }
  if (!isDateAllowed(date, new Date().toISOString().split('T')[0])) {
  setConfirmation('Please select today or a future date.');
  return;
}

  if (!isSlotAvailable(reservations, Number(employee), date, time)) {
    setConfirmation('This time is no longer available. Please choose another.');
    return;
  }

  try {
    const selectedService = services.find(
      (item) => item.name === service
    );

    if (!selectedService) {
      throw new Error('Please select a valid service.');
    }

    await createReservation({
      customerName,
      customerEmail,
      serviceId: selectedService.id,
      employeeId: Number(employee),
      date,
      time
    });

    setConfirmation(
      `Thank you, ${customerName}! Your appointment is confirmed for ${date} at ${time}.`
    );

    setReservations((previous) => [
      ...previous,
      {
        employeeId: Number(employee),
        date,
        time,
        status: 'confirmed'
      }
    ]);

    setTime('');
  } catch (error) {
    setConfirmation(error.message);
  }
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
