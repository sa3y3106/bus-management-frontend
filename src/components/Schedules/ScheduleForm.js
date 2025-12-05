import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { createSchedule, updateSchedule, getSchedule, getBuses, getRoutes } from '../../services/api';

function ScheduleForm() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditMode = Boolean(id);

  const [formData, setFormData] = useState({
    busId: '',
    routeId: '',
    departureTime: '',
    arrivalTime: ''
  });

  const [buses, setBuses] = useState([]);
  const [routes, setRoutes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadBusesAndRoutes();
    if (isEditMode) {
      loadSchedule();
    }
  }, [id]);

  const loadBusesAndRoutes = async () => {
    try {
      const [busesResponse, routesResponse] = await Promise.all([
        getBuses(),
        getRoutes()
      ]);
      setBuses(busesResponse.data);
      setRoutes(routesResponse.data);
    } catch (err) {
      setError('Error al cargar datos');
      console.error(err);
    }
  };

  const loadSchedule = async () => {
    try {
      setLoading(true);
      const response = await getSchedule(id);
      const schedule = response.data;
      
      const formatDateForInput = (dateString) => {
        const date = new Date(dateString);
        return date.toISOString().slice(0, 16);
      };

      setFormData({
        busId: schedule.busId,
        routeId: schedule.routeId,
        departureTime: formatDateForInput(schedule.departureTime),
        arrivalTime: formatDateForInput(schedule.arrivalTime)
      });
    } catch (err) {
      setError('Error al cargar el horario');
      console.error(err);
    } finally {
      setLoading(false);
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
      busId: parseInt(formData.busId),
      routeId: parseInt(formData.routeId),
      departureTime: new Date(formData.departureTime).toISOString(),
      arrivalTime: new Date(formData.arrivalTime).toISOString()
    };

    try {
      if (isEditMode) {
        await updateSchedule(id, dataToSend);
        alert('Horario actualizado exitosamente');
      } else {
        await createSchedule(dataToSend);
        alert('Horario creado exitosamente');
      }
      navigate('/schedules');
    } catch (err) {
      setError('Error al guardar el horario');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading && isEditMode) {
    return <div className="container mt-5"><h3>Cargando...</h3></div>;
  }

  return (
    <div className="container mt-4">
      <div className="row justify-content-center">
        <div className="col-md-8">
          <div className="card">
            <div className="card-header">
              <h3>{isEditMode ? 'Editar Horario' : 'Nuevo Horario'}</h3>
            </div>
            <div className="card-body">
              {error && <div className="alert alert-danger">{error}</div>}
              
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label">Autobús *</label>
                  <select
                    className="form-control"
                    name="busId"
                    value={formData.busId}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Seleccione un autobús</option>
                    {buses.map((bus) => (
                      <option key={bus.id} value={bus.id}>
                        {bus.busNumber} - {bus.model} (Capacidad: {bus.capacity})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="mb-3">
                  <label className="form-label">Ruta *</label>
                  <select
                    className="form-control"
                    name="routeId"
                    value={formData.routeId}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Seleccione una ruta</option>
                    {routes.map((route) => (
                      <option key={route.id} value={route.id}>
                        {route.routeName} ({route.origin} → {route.destination})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="mb-3">
                  <label className="form-label">Hora de Salida *</label>
                  <input
                    type="datetime-local"
                    className="form-control"
                    name="departureTime"
                    value={formData.departureTime}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Hora de Llegada *</label>
                  <input
                    type="datetime-local"
                    className="form-control"
                    name="arrivalTime"
                    value={formData.arrivalTime}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="d-flex justify-content-between">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => navigate('/schedules')}
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={loading}
                  >
                    {loading ? 'Guardando...' : 'Guardar'}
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

export default ScheduleForm;