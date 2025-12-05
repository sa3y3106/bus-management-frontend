import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { createReservation, getSchedules } from '../../services/api';

function ReservationForm() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    scheduleId: '',
    passengerName: '',
    seatNumber: '',
    reservationDate: new Date().toISOString().split('T')[0]
  });

  const [schedules, setSchedules] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadSchedules();
  }, []);

  const loadSchedules = async () => {
    try {
      const response = await getSchedules();
      setSchedules(response.data);
    } catch (err) {
      setError('Error al cargar los horarios');
      console.error(err);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const dataToSend = {
      ...formData,
      scheduleId: parseInt(formData.scheduleId),
      seatNumber: parseInt(formData.seatNumber),
      reservationDate: new Date(formData.reservationDate).toISOString()
    };

    try {
      await createReservation(dataToSend);
      alert('Reserva creada exitosamente');
      navigate('/reservations');
    } catch (err) {
      if (err.response && err.response.data && err.response.data.message) {
        setError(err.response.data.message);
      } else {
        setError('Error al crear la reserva');
      }
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const formatDateTime = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleString('es-ES', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="container mt-4">
      <div className="row justify-content-center">
        <div className="col-md-8">
          <div className="card">
            <div className="card-header">
              <h3>Nueva Reserva</h3>
            </div>
            <div className="card-body">
              {error && <div className="alert alert-danger">{error}</div>}
              
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label">Horario *</label>
                  <select
                    className="form-control"
                    name="scheduleId"
                    value={formData.scheduleId}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Seleccione un horario</option>
                    {schedules.map((schedule) => (
                      <option key={schedule.id} value={schedule.id}>
                        {schedule.routeName} - {schedule.busNumber} | 
                        Salida: {formatDateTime(schedule.departureTime)} | 
                        {schedule.origin} → {schedule.destination}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="mb-3">
                  <label className="form-label">Nombre del Pasajero *</label>
                  <input
                    type="text"
                    className="form-control"
                    name="passengerName"
                    value={formData.passengerName}
                    onChange={handleChange}
                    required
                    placeholder="Ingrese el nombre completo"
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Número de Asiento *</label>
                  <input
                    type="number"
                    className="form-control"
                    name="seatNumber"
                    value={formData.seatNumber}
                    onChange={handleChange}
                    required
                    min="1"
                    placeholder="Ej: 15"
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Fecha de Reserva *</label>
                  <input
                    type="date"
                    className="form-control"
                    name="reservationDate"
                    value={formData.reservationDate}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="d-flex justify-content-between">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => navigate('/reservations')}
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={loading}
                  >
                    {loading ? 'Guardando...' : 'Guardar Reserva'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ReservationForm;