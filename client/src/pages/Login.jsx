import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { login, clearError } from '../store/slices/authSlice';
import { Mail, Lock, Loader2, AlertCircle } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error, user } = useSelector((state) => state.auth);

  useEffect(() => {
    if (user) navigate('/');
    return () => dispatch(clearError());
  }, [user, navigate, dispatch]);

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(login({ email, password }));
  };

  return (
    <div className="flex items-center justify-center px-6 py-12">
      <div className="w-full max-w-md space-y-8 glass p-10 rounded-3xl animate-slide-up">
        <div className="text-center space-y-2">
          <h2 className="text-4xl font-black tracking-tighter">Welcome Back</h2>
          <p className="text-muted">Enter your credentials to access your account</p>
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
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-muted w-5 h-5" />
              <input 
                type="email" 
                required 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email Address" 
                className="w-full bg-card bg-opacity-50 border border-white border-opacity-10 rounded-xl py-4 pl-12 pr-6 focus:outline-none focus:border-accent transition-all"
              />
            </div>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-muted w-5 h-5" />
              <input 
                type="password" 
                required 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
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
            {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : <span>Login</span>}
          </button>
        </form>

        <p className="text-center text-muted">
          Don't have an account? <Link to="/register" className="text-accent hover:underline font-bold">Register</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
