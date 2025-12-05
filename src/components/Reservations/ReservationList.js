import React, { useState, useEffect } from 'react';
import { getReservations, deleteReservation } from '../../services/api';
import { Link } from 'react-router-dom';

function ReservationList() {
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadReservations();
  }, []);

  const loadReservations = async () => {
    try {
      setLoading(true);
      const response = await getReservations();
      setReservations(response.data);
      setError(null);
    } catch (err) {
      setError('Error al cargar las reservas');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('¿Estás seguro de eliminar esta reserva?')) {
      try {
        await deleteReservation(id);
        loadReservations();
        alert('Reserva eliminada exitosamente');
      } catch (err) {
        alert('Error al eliminar la reserva');
        console.error(err);
      }
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    });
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

  if (loading) return <div className="container mt-5"><h3>Cargando...</h3></div>;
  if (error) return <div className="container mt-5"><div className="alert alert-danger">{error}</div></div>;

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Lista de Reservas</h2>
        <Link to="/reservations/new" className="btn btn-primary">
          + Nueva Reserva
        </Link>
      </div>

      {reservations.length === 0 ? (
        <div className="alert alert-info">No hay reservas registradas</div>
      ) : (
        <div className="table-responsive">
          <table className="table table-striped table-hover">
            <thead className="table-dark">
              <tr>
                <th>ID</th>
                <th>Pasajero</th>
                <th>Asiento</th>
                <th>Fecha Reserva</th>
                <th>Autobús</th>
                <th>Ruta</th>
                <th>Salida</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {reservations.map((reservation) => (
                <tr key={reservation.id}>
                  <td>{reservation.id}</td>
                  <td><strong>{reservation.passengerName}</strong></td>
                  <td>
                    <span className="badge bg-info">
                      Asiento {reservation.seatNumber}
                    </span>
                  </td>
                  <td>{formatDate(reservation.reservationDate)}</td>
                  <td>
                    {reservation.schedule.busNumber}
                    <br />
                    <small className="text-muted">ID: {reservation.scheduleId}</small>
                  </td>
                  <td>
                    <strong>{reservation.schedule.routeName}</strong>
                    <br />
                    <small className="text-muted">
                      {reservation.schedule.origin} → {reservation.schedule.destination}
                    </small>
                  </td>
                  <td>{formatDateTime(reservation.schedule.departureTime)}</td>
                  <td>
                    <button
                      onClick={() => handleDelete(reservation.id)}
                      className="btn btn-sm btn-danger"
                    >
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default ReservationList;