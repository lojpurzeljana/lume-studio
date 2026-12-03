const OPENING_TIME = '09:00';
const CLOSING_TIME = '17:00';

function isWithinWorkingHours(time) {
  return time >= OPENING_TIME && time < CLOSING_TIME;
}

function isAlreadyBooked(reservations, employeeId, date, time) {
  return reservations.some((reservation) => {
    return (
      reservation.employeeId === employeeId &&
      reservation.date === date &&
      reservation.time === time &&
      reservation.status !== 'cancelled'
    );
  });
}

export function isSlotAvailable(reservations, employeeId, date, time) {
  if (!isWithinWorkingHours(time)) {
    return false;
  }

  return !isAlreadyBooked(reservations, employeeId, date, time);
}
export function isDateAllowed(date, today) {
  return date >= today;
}