const API_URL = 'http://localhost:5000/api';

// Get all employees
export async function getEmployees() {
  const response = await fetch(`${API_URL}/employees`);

  if (!response.ok) {
    throw new Error('Failed to fetch employees');
  }

  return response.json();
}

// Get all services
export async function getServices() {
  const response = await fetch(`${API_URL}/services`);

  if (!response.ok) {
    throw new Error('Failed to fetch services');
  }

  return response.json();
}
// Create a new reservation
export async function createReservation(reservationData) {
  console.log('Sending reservation:', reservationData);
  const response = await fetch(`${API_URL}/reservations`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(reservationData)
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || 'Failed to create reservation');
  }

  return data;
}
// Get all reservations
export async function getReservations() {
  const response = await fetch(`${API_URL}/reservations`);

  if (!response.ok) {
    throw new Error('Failed to fetch reservations');
  }

  return response.json();
}