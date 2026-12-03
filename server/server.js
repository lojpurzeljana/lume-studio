

import express from 'express';
import cors from 'cors';
import initSqlJs from 'sql.js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

const dbPath = path.join(__dirname, 'lume_studio.db');

async function startServer() {
  const SQL = await initSqlJs();

  let db;

  if (fs.existsSync(dbPath)) {
    const fileBuffer = fs.readFileSync(dbPath);
    db = new SQL.Database(fileBuffer);
  } else {
    db = new SQL.Database();
  }

  db.run(`
    CREATE TABLE IF NOT EXISTS employees (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      position TEXT
    );

    CREATE TABLE IF NOT EXISTS services (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      duration INTEGER NOT NULL,
      price REAL NOT NULL
    );

    CREATE TABLE IF NOT EXISTS clients (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS reservations (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      client_id INTEGER NOT NULL,
      employee_id INTEGER NOT NULL,
      service_id INTEGER NOT NULL,
      date TEXT NOT NULL,
      time TEXT NOT NULL,
      status TEXT DEFAULT 'confirmed',
      FOREIGN KEY (client_id) REFERENCES clients(id),
      FOREIGN KEY (employee_id) REFERENCES employees(id),
      FOREIGN KEY (service_id) REFERENCES services(id)
    );
  `);

  fs.writeFileSync(dbPath, Buffer.from(db.export()));

  console.log('Database connected successfully!');
  // Insert employees if the table is empty
const employeeCheck = db.exec('SELECT COUNT(*) FROM employees');
const employeeCount = employeeCheck[0].values[0][0];

if (employeeCount === 0) {
  db.run(`
    INSERT INTO employees (name, position) VALUES
    ('Sofia', 'Beauty Specialist'),
    ('Isabella', 'Nail Technician'),
    ('Emma', 'Skin Care Specialist');
  `);

  fs.writeFileSync(dbPath, Buffer.from(db.export()));
}
// Insert services if the table is empty
const serviceCheck = db.exec('SELECT COUNT(*) FROM services');
const serviceCount = serviceCheck[0].values[0][0];

if (serviceCount === 0) {
  db.run(`
    INSERT INTO services (name, duration, price) VALUES
    ('Classic Facial', 60, 45),
    ('Deep Cleansing', 75, 60),
    ('Relaxing Massage', 60, 50),
    ('Manicure', 45, 30),
    ('Pedicure', 60, 40);
  `);

  fs.writeFileSync(dbPath, Buffer.from(db.export()));
}

  app.get('/api/status', (req, res) => {
    res.json({ message: 'LUME Studio API is running!' });
  });
  // Get all employees
app.get('/api/employees', (req, res) => {
  const result = db.exec('SELECT * FROM employees');

  const employees = result.length
    ? result[0].values.map((row) => ({
        id: row[0],
        name: row[1],
        position: row[2],
      }))
    : [];

  res.json(employees);
});
// Get all services
app.get('/api/services', (req, res) => {
  const result = db.exec('SELECT * FROM services');

  const services = result.length
    ? result[0].values.map((row) => ({
        id: row[0],
        name: row[1],
        duration: row[2],
        price: row[3],
      }))
    : [];

  res.json(services);
});

// Create a new reservation
app.post('/api/reservations', (req, res) => {
  console.log('POST REQUEST RECEIVED!');
  const {
    customerName,
    customerEmail,
    serviceId,
    employeeId,
    date,
    time
  } = req.body;

  if (
    !customerName ||
    !customerEmail ||
    !serviceId ||
    !employeeId ||
    !date ||
    !time
  ) {
    return res.status(400).json({
      error: 'All fields are required.'
    });
  }

  const existing = db.exec(
    `SELECT id FROM reservations
     WHERE employee_id = ?
     AND date = ?
     AND time = ?
     AND status != 'cancelled'`,
    [Number(employeeId), date, time]
  );

  if (existing.length && existing[0].values.length > 0) {
    return res.status(409).json({
      error: 'This time slot is already booked.'
    });
  }

  db.run(
    'INSERT INTO clients (name, email) VALUES (?, ?)',
    [customerName, customerEmail]
  );

  const clientResult = db.exec('SELECT last_insert_rowid()');
  const clientId = clientResult[0].values[0][0];

  db.run(
    `INSERT INTO reservations
    (client_id, employee_id, service_id, date, time, status)
    VALUES (?, ?, ?, ?, ?, 'confirmed')`,
    [clientId, Number(employeeId), Number(serviceId), date, time]
  );

  const reservationResult = db.exec('SELECT last_insert_rowid()');
  const reservationId = reservationResult[0].values[0][0];
  console.log('New reservation ID:', reservationId);
console.log('Database contents:', db.exec('SELECT * FROM reservations'));

  fs.writeFileSync(dbPath, Buffer.from(db.export()));

  res.status(201).json({
    message: 'Reservation created successfully!',
    reservationId
  });
});
// Get all active reservations
app.get('/api/reservations', (req, res) => {
  const result = db.exec(`
    SELECT id, employee_id, date, time, status
    FROM reservations
    WHERE status != 'cancelled'
  `);

  const reservations = result.length
    ? result[0].values.map((row) => ({
        id: row[0],
        employeeId: row[1],
        date: row[2],
        time: row[3],
        status: row[4]
      }))
    : [];

  res.json(reservations);
});

  app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
}

startServer().catch(console.error);
