import express from 'express';

const app = express();
const PORT = process.env.PORT || 5000;

const doctors = [
  {
    id: 'doctor-1',
    name: 'Dr. neer patil',
    email: 'neer@gmail.com',
    specialisation: 'Cardiologist',
    availability: 'Monday - Friday, 9:00 AM - 1:00 PM',
  },
  {
    id: 'doctor-2',
    name: 'Dr. prince patel',
    email: 'prince@gmail.com',
    specialisation: 'Dermatologist',
    availability: 'Tuesday - Saturday, 11:00 AM - 4:00 PM',
  },
];

const appointments = [
  {
    id: 'appointment-1',
    patientId: 'patient-1',
    doctorId: 'doctor-1',
    date: '2026-08-20',
    timeSlot: '10:00 AM - 10:30 AM',
    status: 'confirmed',
    reason: 'Routine check-up',
  },
];

app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', 'http://localhost:5173');
  next();
});

function requestLogger(req, res, next) {
  console.log(`[${req.method}] ${req.path} [${new Date().toISOString()}]`);
  next();
}

app.use(requestLogger);
app.use(express.json());

app.get('/api/v1/appointments', (req, res) => {
  res.status(200).json({ success: true, data: appointments });
});

app.post('/api/v1/appointments', (req, res, next) => {
  try {
    const { patientId, doctorId, date, timeSlot, status = 'pending', reason = '' } = req.body;
    const requiredFields = ['patientId', 'doctorId', 'date', 'timeSlot'];
    const missingField = requiredFields.find((field) => !req.body[field]);

    if (missingField) {
      return res.status(400).json({
        success: false,
        error: { message: `${missingField} is required` },
      });
    }

    if (!['pending', 'confirmed', 'cancelled'].includes(status)) {
      return res.status(400).json({
        success: false,
        error: { message: 'status must be pending, confirmed, or cancelled' },
      });
    }

    const appointment = {
      id: `appointment-${appointments.length + 1}`,
      patientId,
      doctorId,
      date,
      timeSlot,
      status,
      reason,
    };

    appointments.push(appointment);
    return res.status(201).json({ success: true, data: appointment });
  } catch (error) {
    return next(error);
  }
});

app.get('/api/v1/doctors', (req, res) => {
  res.status(200).json({ success: true, data: doctors });
});

app.use((req, res, next) => {
  const error = new Error(`Route not found: ${req.method} ${req.path}`);
  error.statusCode = 404;
  next(error);
});

app.use((error, req, res, next) => {
  console.error(error.message);
  res.status(error.statusCode || 500).json({
    success: false,
    error: {
      message: error.statusCode ? error.message : 'Internal server error',
    },
  });
});

app.listen(PORT, () => {
  console.log(`API server running at http://localhost:${PORT}`);
});
