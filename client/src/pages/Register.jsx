import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { register, clearError } from '../store/slices/authSlice';
import { Mail, Lock, User, Loader2, AlertCircle } from 'lucide-react';

const Register = () => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error, user } = useSelector((state) => state.auth);

  useEffect(() => {
    if (user) navigate('/');
    return () => dispatch(clearError());
  }, [user, navigate, dispatch]);

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(register(formData));
  };

  return (
    <div className="flex items-center justify-center px-6 py-12">
      <div className="w-full max-w-md space-y-8 glass p-10 rounded-3xl animate-slide-up">
        <div className="text-center space-y-2">
          <h2 className="text-4xl font-black tracking-tighter">Create Account</h2>
          <p className="text-muted">Join CineBook to book your favorite movies</p>
        </div>

        {error && (
          <div className="bg-accent bg-opacity-10 border border-accent border-opacity-20 text-accent p-4 rounded-xl flex items-center space-x-2 animate-fade-in">
            <AlertCircle className="w-5 h-5" />
            <p className="text-sm font-medium">{error}</p>
          </div>
        )}

        <form className="space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-4">
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-muted w-5 h-5" />
              <input 
                type="text" 
                required 
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Full Name" 
                className="w-full bg-card bg-opacity-50 border border-white border-opacity-10 rounded-xl py-4 pl-12 pr-6 focus:outline-none focus:border-accent transition-all"
              />
            </div>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-muted w-5 h-5" />
              <input 
                type="email" 
                required 
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="Email Address" 
                className="w-full bg-card bg-opacity-50 border border-white border-opacity-10 rounded-xl py-4 pl-12 pr-6 focus:outline-none focus:border-accent transition-all"
              />
            </div>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-muted w-5 h-5" />
              <input 
                type="password" 
                required 
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                placeholder="Password" 
                className="w-full bg-card bg-opacity-50 border border-white border-opacity-10 rounded-xl py-4 pl-12 pr-6 focus:outline-none focus:border-accent transition-all"
              />
            </div>
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full btn-primary py-4 flex justify-center items-center space-x-2"
          >
            {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : <span>Sign Up</span>}
          </button>
        </form>

        <p className="text-center text-muted">
          Already have an account? <Link to="/login" className="text-accent hover:underline font-bold">Login</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
