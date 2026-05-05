import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';
import store from './store/store';
import Navbar from './components/layout/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import MovieDetailsPage from './pages/MovieDetailsPage';
import BookingPage from './pages/BookingPage';
import MyBookings from './pages/MyBookings';
import AdminDashboard from './pages/AdminDashboard';
import ManageMovies from './pages/ManageMovies';
import ManageShows from './pages/ManageShows';
import ManageTheatres from './pages/ManageTheatres';
import Movies from './pages/Movies';

function App() {
  return (
    <Provider store={store}>
      <Router>
        <div className="min-h-screen bg-background text-premium selection:bg-accent selection:text-white">
          <Navbar />
          <main className="pt-24 pb-12">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/movies" element={<Movies />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/movie/:id" element={<MovieDetailsPage />} />
              <Route path="/book/:showId" element={<BookingPage />} />
              <Route path="/my-bookings" element={<MyBookings />} />
              <Route path="/admin" element={<AdminDashboard />} />
              <Route path="/admin/movies" element={<ManageMovies />} />
              <Route path="/admin/shows" element={<ManageShows />} />
              <Route path="/admin/theatres" element={<ManageTheatres />} />
            </Routes>
          </main>
          <footer className="py-12 border-t border-white border-opacity-5 text-center text-muted">
            <p>&copy; 2026 CineBook Movie Booking. Crafted with ❤️ for movie lovers.</p>
          </footer>
        </div>
      </Router>
    </Provider>
  );
}

export default App;
