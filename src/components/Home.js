import React from 'react';

function Home() {
  return (
    <div className="container mt-5">
      <div className="jumbotron">
        <h1 className="display-4">¡Bienvenido al Sistema de Gestión de Autobuses!</h1>
        <p className="lead">
          Administra autobuses, rutas, horarios y reservas de manera eficiente.
        </p>
        <hr className="my-4" />
        <p>Selecciona una opción del menú para comenzar.</p>
        <div className="row mt-5">
          <div className="col-md-3">
            <div className="card text-center">
              <div className="card-body">
                <h5 className="card-title">🚌 Autobuses</h5>
                <p className="card-text">Gestiona la flota de autobuses</p>
                <a href="/buses" className="btn btn-primary">
                  Ver Autobuses
                </a>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card text-center">
              <div className="card-body">
                <h5 className="card-title">🗺️ Rutas</h5>
                <p className="card-text">Administra las rutas disponibles</p>
                <a href="/routes" className="btn btn-primary">
                  Ver Rutas
                </a>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card text-center">
              <div className="card-body">
                <h5 className="card-title">🕐 Horarios</h5>
                <p className="card-text">Configura horarios de viajes</p>
                <a href="/schedules" className="btn btn-primary">
                  Ver Horarios
                </a>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card text-center">
              <div className="card-body">
                <h5 className="card-title">🎫 Reservas</h5>
                <p className="card-text">Gestiona las reservas de pasajeros</p>
                <a href="/reservations" className="btn btn-primary">
                  Ver Reservas
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;