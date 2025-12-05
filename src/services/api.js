import axios from 'axios';

const API_URL = 'https://localhost:7017/api'; // Ajusta el puerto según tu API

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Buses
export const getBuses = () => api.get('/Buses');
export const getBus = (id) => api.get(`/Buses/${id}`);
export const createBus = (bus) => api.post('/Buses', bus);
export const updateBus = (id, bus) => api.put(`/Buses/${id}`, bus);
export const deleteBus = (id) => api.delete(`/Buses/${id}`);

// Routes
export const getRoutes = () => api.get('/Routes');
export const getRoute = (id) => api.get(`/Routes/${id}`);
export const createRoute = (route) => api.post('/Routes', route);
export const updateRoute = (id, route) => api.put(`/Routes/${id}`, route);
export const deleteRoute = (id) => api.delete(`/Routes/${id}`);

// Schedules
export const getSchedules = () => api.get('/Schedules');
export const getSchedule = (id) => api.get(`/Schedules/${id}`);
export const createSchedule = (schedule) => api.post('/Schedules', schedule);
export const updateSchedule = (id, schedule) => api.put(`/Schedules/${id}`, schedule);
export const deleteSchedule = (id) => api.delete(`/Schedules/${id}`);

// Reservations
export const getReservations = () => api.get('/Reservations');
export const getReservation = (id) => api.get(`/Reservations/${id}`);
export const createReservation = (reservation) => api.post('/Reservations', reservation);
export const deleteReservation = (id) => api.delete(`/Reservations/${id}`);

export default api;