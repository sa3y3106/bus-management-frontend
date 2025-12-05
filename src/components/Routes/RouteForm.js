import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { createRoute, updateRoute, getRoute } from '../../services/api';

function RouteForm() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditMode = Boolean(id);

  const [formData, setFormData] = useState({
    routeName: '',
    origin: '',
    destination: '',
    distance: ''
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (isEditMode) {
      loadRoute();
    }
  }, [id]);

  const loadRoute = async () => {
    try {
      setLoading(true);
      const response = await getRoute(id);
      setFormData(response.data);
    } catch (err) {
      setError('Error al cargar la ruta');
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

    try {
      if (isEditMode) {
        await updateRoute(id, formData);
        alert('Ruta actualizada exitosamente');
      } else {
        await createRoute(formData);
        alert('Ruta creada exitosamente');
      }
      navigate('/routes');
    } catch (err) {
      setError('Error al guardar la ruta');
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
              <h3>{isEditMode ? 'Editar Ruta' : 'Nueva Ruta'}</h3>
            </div>
            <div className="card-body">
              {error && <div className="alert alert-danger">{error}</div>}
              
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label">Nombre de Ruta *</label>
                  <input
                    type="text"
                    className="form-control"
                    name="routeName"
                    value={formData.routeName}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Origen *</label>
                  <input
                    type="text"
                    className="form-control"
                    name="origin"
                    value={formData.origin}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Destino *</label>
                  <input
                    type="text"
                    className="form-control"
                    name="destination"
                    value={formData.destination}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Distancia (km) *</label>
                  <input
                    type="number"
                    step="0.1"
                    className="form-control"
                    name="distance"
                    value={formData.distance}
                    onChange={handleChange}
                    required
                    min="0"
                  />
                </div>

                <div className="d-flex justify-content-between">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => navigate('/routes')}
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

export default RouteForm;