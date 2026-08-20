import { useEffect, useState } from 'react';

function DoctorsPage() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchDoctors() {
      try {
        const response = await fetch('/api/v1/doctors');

        if (!response.ok) {
          throw new Error('Unable to load doctors');
        }

        const result = await response.json();
        setData(result.data);
      } catch (requestError) {
        setError(requestError.message);
      } finally {
        setLoading(false);
      }
    }

    fetchDoctors();
  }, []);

  return (
    <section className="page-section">
      <h2>Doctors</h2>
      {loading && <p role="status">Loading doctors...</p>}
      {!loading && error && <p role="alert">Error: {error}</p>}
      {!loading && !error && (
        <div className="doctor-list">
          {data.map((doctor) => (
            <article className="doctor-card" key={doctor.id}>
              <h3>{doctor.name}</h3>
              <p><strong>Email:</strong> {doctor.email}</p>
              <p><strong>Specialisation:</strong> {doctor.specialisation}</p>
              <p><strong>Availability:</strong> {doctor.availability}</p>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default DoctorsPage;
