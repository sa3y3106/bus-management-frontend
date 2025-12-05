import React, { useState, useEffect } from 'react';
import { getBuses, deleteBus } from '../../services/api';
import { Link } from 'react-router-dom';

function BusList() {
  const [buses, setBuses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadBuses();
  }, []);

  const loadBuses = async () => {
    try {
      setLoading(true);
      const response = await getBuses();
      setBuses(response.data);
      setError(null);
    } catch (err) {
      setError('Error al cargar los autobuses');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('¿Estás seguro de eliminar este autobús?')) {
      try {
        await deleteBus(id);
        loadBuses();
        alert('Autobús eliminado exitosamente');
      } catch (err) {
        alert('Error al eliminar el autobús');
        console.error(err);
      }
    }
  };

  if (loading) return <div className="container mt-5"><h3>Cargando...</h3></div>;
  if (error) return <div className="container mt-5"><div className="alert alert-danger">{error}</div></div>;

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Lista de Autobuses</h2>
        <Link to="/buses/new" className="btn btn-primary">
          + Nuevo Autobús
        </Link>
      </div>

      {buses.length === 0 ? (
        <div className="alert alert-info">No hay autobuses registrados</div>
      ) : (
        <div className="table-responsive">
          <table className="table table-striped table-hover">
            <thead className="table-dark">
              <tr>
                <th>ID</th>
                <th>Número de Autobús</th>
                <th>Modelo</th>
                <th>Capacidad</th>
                <th>Año</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {buses.map((bus) => (
                <tr key={bus.id}>
                  <td>{bus.id}</td>
                  <td>{bus.busNumber}</td>
                  <td>{bus.model}</td>
                  <td>{bus.capacity}</td>
                  <td>{bus.year}</td>
                  <td>
                    <span className={`badge ${bus.status === 'Active' ? 'bg-success' : 'bg-secondary'}`}>
                      {bus.status}
                    </span>
                  </td>
                  <td>
                    <Link to={`/buses/edit/${bus.id}`} className="btn btn-sm btn-warning me-2">
                      Editar
                    </Link>
                    <button
                      onClick={() => handleDelete(bus.id)}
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

export default BusList;