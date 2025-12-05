import React, { useState, useEffect } from 'react';
import { getSchedules, deleteSchedule } from '../../services/api';
import { Link } from 'react-router-dom';

function ScheduleList() {
  const [schedules, setSchedules] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadSchedules();
  }, []);

  const loadSchedules = async () => {
    try {
      setLoading(true);
      const response = await getSchedules();
      setSchedules(response.data);
      setError(null);
    } catch (err) {
      setError('Error al cargar los horarios');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('¿Estás seguro de eliminar este horario?')) {
      try {
        await deleteSchedule(id);
        loadSchedules();
        alert('Horario eliminado exitosamente');
      } catch (err) {
        alert('Error al eliminar el horario');
        console.error(err);
      }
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

  if (loading) return <div className="container mt-5"><h3>Cargando...</h3></div>;
  if (error) return <div className="container mt-5"><div className="alert alert-danger">{error}</div></div>;

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Lista de Horarios</h2>
        <Link to="/schedules/new" className="btn btn-primary">
          + Nuevo Horario
        </Link>
      </div>

      {schedules.length === 0 ? (
        <div className="alert alert-info">No hay horarios registrados</div>
      ) : (
        <div className="table-responsive">
          <table className="table table-striped table-hover">
            <thead className="table-dark">
              <tr>
                <th>ID</th>
                <th>Autobús</th>
                <th>Ruta</th>
                <th>Origen → Destino</th>
                <th>Hora Salida</th>
                <th>Hora Llegada</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {schedules.map((schedule) => (
                <tr key={schedule.id}>
                  <td>{schedule.id}</td>
                  <td>
                    <strong>{schedule.busNumber}</strong>
                    <br />
                    <small className="text-muted">{schedule.busModel}</small>
                  </td>
                  <td>{schedule.routeName}</td>
                  <td>
                    {schedule.origin} → {schedule.destination}
                  </td>
                  <td>{formatDateTime(schedule.departureTime)}</td>
                  <td>{formatDateTime(schedule.arrivalTime)}</td>
                  <td>
                    <Link to={`/schedules/edit/${schedule.id}`} className="btn btn-sm btn-warning me-2">
                      Editar
                    </Link>
                    <button
                      onClick={() => handleDelete(schedule.id)}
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

export default ScheduleList;