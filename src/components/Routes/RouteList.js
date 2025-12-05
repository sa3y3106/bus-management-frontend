import React, { useState, useEffect } from 'react';
import { getRoutes, deleteRoute } from '../../services/api';
import { Link } from 'react-router-dom';

function RouteList() {
  const [routes, setRoutes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadRoutes();
  }, []);

  const loadRoutes = async () => {
    try {
      setLoading(true);
      const response = await getRoutes();
      setRoutes(response.data);
      setError(null);
    } catch (err) {
      setError('Error al cargar las rutas');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('¿Estás seguro de eliminar esta ruta?')) {
      try {
        await deleteRoute(id);
        loadRoutes();
        alert('Ruta eliminada exitosamente');
      } catch (err) {
        alert('Error al eliminar la ruta');
        console.error(err);
      }
    }
  };

  if (loading) return <div className="container mt-5"><h3>Cargando...</h3></div>;
  if (error) return <div className="container mt-5"><div className="alert alert-danger">{error}</div></div>;

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Lista de Rutas</h2>
        <Link to="/routes/new" className="btn btn-primary">
          + Nueva Ruta
        </Link>
      </div>

      {routes.length === 0 ? (
        <div className="alert alert-info">No hay rutas registradas</div>
      ) : (
        <div className="table-responsive">
          <table className="table table-striped table-hover">
            <thead className="table-dark">
              <tr>
                <th>ID</th>
                <th>Nombre de Ruta</th>
                <th>Origen</th>
                <th>Destino</th>
                <th>Distancia (km)</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {routes.map((route) => (
                <tr key={route.id}>
                  <td>{route.id}</td>
                  <td>{route.routeName}</td>
                  <td>{route.origin}</td>
                  <td>{route.destination}</td>
                  <td>{route.distance}</td>
                  <td>
                    <Link to={`/routes/edit/${route.id}`} className="btn btn-sm btn-warning me-2">
                      Editar
                    </Link>
                    <button
                      onClick={() => handleDelete(route.id)}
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

export default RouteList;