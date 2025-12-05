import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';

// Buses
import BusList from './components/Buses/BusList';
import BusForm from './components/Buses/BusForm';

// Routes
import RouteList from './components/Routes/RouteList';
import RouteForm from './components/Routes/RouteForm';

// Schedules
import ScheduleList from './components/Schedules/ScheduleList';
import ScheduleForm from './components/Schedules/ScheduleForm';

// Reservations
import ReservationList from './components/Reservations/ReservationList';
import ReservationForm from './components/Reservations/ReservationForm';

import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          
          {/* Buses Routes */}
          <Route path="/buses" element={<BusList />} />
          <Route path="/buses/new" element={<BusForm />} />
          <Route path="/buses/edit/:id" element={<BusForm />} />
          
          {/* Routes Routes */}
          <Route path="/routes" element={<RouteList />} />
          <Route path="/routes/new" element={<RouteForm />} />
          <Route path="/routes/edit/:id" element={<RouteForm />} />
          
          {/* Schedules Routes */}
          <Route path="/schedules" element={<ScheduleList />} />
          <Route path="/schedules/new" element={<ScheduleForm />} />
          <Route path="/schedules/edit/:id" element={<ScheduleForm />} />
          
          {/* Reservations Routes */}
          <Route path="/reservations" element={<ReservationList />} />
          <Route path="/reservations/new" element={<ReservationForm />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;