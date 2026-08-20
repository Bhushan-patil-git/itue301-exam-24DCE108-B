import 'dotenv/config';
import express from 'express';
import mongoose from 'mongoose';
import Patient from './models/Patient.js';
import Doctor from './models/Doctor.js';
import Appointment from './models/Appointment.js';

const app = express();
const PORT = process.env.MONGO_PORT || 5001;
const MONGO_URI = process.env.MONGO_URI;

if (!MONGO_URI) {
  throw new Error('MONGO_URI is missing from .env');
}

app.use(express.json());

function validationMessage(error) {
  if (error instanceof mongoose.Error.ValidationError) {
    return Object.values(error.errors).map((fieldError) => fieldError.message).join('; ');
  }

  if (error.code === 11000) {
    return 'A patient with this email already exists';
  }

  return 'Database operation failed';
}

app.post('/api/v1/mongo/patients', async (req, res) => {
  try {
    const patient = await Patient.create(req.body);
    return res.status(201).json({ success: true, data: patient });
  } catch (error) {
    return res.status(400).json({
      success: false,
      error: { message: validationMessage(error) },
    });
  }
});

app.post('/api/v1/mongo/doctors', async (req, res) => {
  try {
    const doctor = await Doctor.create(req.body);
    return res.status(201).json({ success: true, data: doctor });
  } catch (error) {
    return res.status(400).json({
      success: false,
      error: { message: validationMessage(error) },
    });
  }
});

app.post('/api/v1/mongo/appointments', async (req, res) => {
  try {
    const appointment = await Appointment.create(req.body);
    return res.status(201).json({ success: true, data: appointment });
  } catch (error) {
    return res.status(400).json({
      success: false,
      error: { message: validationMessage(error) },
    });
  }
});

app.get('/api/v1/mongo/appointments', async (req, res) => {
  try {
    const appointments = await Appointment.find()
      .populate('patientId')
      .populate('doctorId');
    return res.status(200).json({ success: true, data: appointments });
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: { message: validationMessage(error) },
    });
  }
});

async function startServer() {
  await mongoose.connect(MONGO_URI);
  console.log('Connected to MongoDB');
  app.listen(PORT, () => {
    console.log(`MongoDB API server running at http://localhost:${PORT}`);
  });
}

startServer().catch((error) => {
  console.error(`MongoDB connection failed: ${error.message}`);
  process.exitCode = 1;
});
