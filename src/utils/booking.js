export function isSlotAvailable(
  reservations,
  employeeId,
  date,
  time
) {
  const isAlreadyBooked = reservations.some((reservation) => {
    const sameEmployee = reservation.employeeId === employeeId;
    const sameDate = reservation.date === date;
    const sameTime = reservation.time === time;
    const isActive = reservation.status !== 'cancelled';

    return sameEmployee && sameDate && sameTime && isActive;
  });

  return !isAlreadyBooked;
}