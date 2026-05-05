import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../../store/slices/authSlice';
import { Film, User, LogOut, Ticket } from 'lucide-react';

const Navbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass bg-opacity-80 backdrop-blur-md">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <Link to="/" className="flex items-center space-x-2 text-2xl font-bold text-accent">
          <Film className="w-8 h-8" />
          <span className="tracking-tighter">CineBook</span>
        </Link>

        <div className="flex items-center space-x-8">
          <Link to="/" className="text-premium hover:text-accent transition-colors font-medium">Home</Link>
          <Link to="/movies" className="text-premium hover:text-accent transition-colors font-medium">Movies</Link>
          {user && user.isAdmin && (
            <Link to="/admin" className="text-accent hover:text-white transition-colors font-bold flex items-center space-x-1">
              <User className="w-4 h-4" />
              <span>Admin</span>
            </Link>
          )}
          
          {user ? (
            <div className="flex items-center space-x-6">
              <Link to="/my-bookings" className="flex items-center space-x-1 text-premium hover:text-accent transition-colors">
                <Ticket className="w-5 h-5" />
                <span>My Bookings</span>
              </Link>
              <div className="flex items-center space-x-2 text-premium">
                <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center text-sm font-bold">
                  {user.name.charAt(0)}
                </div>
                <span className="font-medium">{user.name}</span>
              </div>
              <button onClick={handleLogout} className="text-muted hover:text-accent transition-colors">
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          ) : (
            <div className="flex items-center space-x-4">
              <Link to="/login" className="text-premium hover:text-accent transition-colors">Login</Link>
              <Link to="/register" className="btn-primary">Register</Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
