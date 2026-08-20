import { useState } from 'react';
import AppointmentCard from '../components/AppointmentCard';

function BookingPage() {
  const [formData, setFormData] = useState({
    patientName: '',
    doctorName: '',
    date: '',
    timeSlot: '',
  });
  const [submittedAppointment, setSubmittedAppointment] = useState(null);

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((currentData) => ({ ...currentData, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    setSubmittedAppointment({ ...formData, status: 'pending' });
  }

  return (
    <section className="page-section">
      <h2>Book an Appointment</h2>
      <form className="booking-form" onSubmit={handleSubmit}>
        <label>
          Patient name
          <input name="patientName" value={formData.patientName} onChange={handleChange} required />
        </label>
        <label>
          Doctor name
          <input name="doctorName" value={formData.doctorName} onChange={handleChange} required />
        </label>
        <label>
          Date
          <input type="date" name="date" value={formData.date} onChange={handleChange} required />
        </label>
        <label>
          Time slot
          <input name="timeSlot" value={formData.timeSlot} onChange={handleChange} placeholder="10:00 AM - 10:30 AM" required />
        </label>
        <p className="form-preview">
          Patient: <strong>{formData.patientName || 'Enter a patient name'}</strong>
        </p>
        <button type="submit">Create appointment</button>
      </form>

      {submittedAppointment && (
        <AppointmentCard
          patientName={submittedAppointment.patientName}
          doctorName={submittedAppointment.doctorName}
          date={submittedAppointment.date}
          timeSlot={submittedAppointment.timeSlot}
          status={submittedAppointment.status}
        />
      )}
    </section>
  );
}

export default BookingPage;
