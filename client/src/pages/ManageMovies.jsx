import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useSelector } from 'react-redux';
import { Plus, Edit2, Trash2, X, Loader2 } from 'lucide-react';

const ManageMovies = () => {
  const [movies, setMovies] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ title: '', description: '', duration: '', genre: '', language: '', releaseDate: '', posterUrl: '', cast: '', rating: 0 });
  const { user } = useSelector((state) => state.auth);

  const fetchMovies = async () => {
    const { data } = await axios.get('http://localhost:5005/api/movies');
    setMovies(data);
  };

  useEffect(() => { fetchMovies(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const config = { headers: { Authorization: `Bearer ${user.token}` } };
    try {
      const movieData = { ...formData, cast: formData.cast.split(',').map(c => c.trim()) };
      await axios.post('http://localhost:5005/api/movies', movieData, config);
      fetchMovies();
      setShowModal(false);
      setFormData({ title: '', description: '', duration: '', genre: '', language: '', releaseDate: '', posterUrl: '', cast: '', rating: 0 });
    } catch (err) {
      alert(err.response?.data?.message || 'Error creating movie');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this movie?')) return;
    const config = { headers: { Authorization: `Bearer ${user.token}` } };
    await axios.delete(`http://localhost:5005/api/movies/${id}`, config);
    fetchMovies();
  };

  return (
    <div className="container mx-auto px-6 space-y-8">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold">Manage Movies</h2>
        <button onClick={() => setShowModal(true)} className="btn-primary flex items-center space-x-2">
          <Plus className="w-5 h-5" />
          <span>Add Movie</span>
        </button>
      </div>

      <div className="glass overflow-hidden rounded-3xl">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-white/5 bg-white/5">
              <th className="px-6 py-4 font-bold">Movie</th>
              <th className="px-6 py-4 font-bold">Genre</th>
              <th className="px-6 py-4 font-bold">Duration</th>
              <th className="px-6 py-4 font-bold text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {movies.map(movie => (
              <tr key={movie._id} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center space-x-4">
                    <img src={movie.posterUrl} className="w-12 h-16 object-cover rounded-lg" alt="" />
                    <span className="font-bold">{movie.title}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-muted">{movie.genre}</td>
                <td className="px-6 py-4 text-muted">{movie.duration} min</td>
                <td className="px-6 py-4 text-right space-x-4">
                  <button className="text-blue-400 hover:text-blue-300"><Edit2 className="w-5 h-5" /></button>
                  <button onClick={() => handleDelete(movie._id)} className="text-accent hover:text-red-400"><Trash2 className="w-5 h-5" /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-background/80 backdrop-blur-sm">
          <div className="glass w-full max-w-2xl p-10 rounded-[2.5rem] relative space-y-8 animate-slide-up">
            <button onClick={() => setShowModal(false)} className="absolute top-8 right-8 text-muted hover:text-white"><X /></button>
            <h3 className="text-3xl font-bold">Add New Movie</h3>
            <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-6">
              <input type="text" placeholder="Title" required className="bg-card p-4 rounded-xl border border-white/10 outline-none" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} />
              <input type="text" placeholder="Genre" required className="bg-card p-4 rounded-xl border border-white/10 outline-none" value={formData.genre} onChange={e => setFormData({...formData, genre: e.target.value})} />
              <input type="number" placeholder="Duration (min)" required className="bg-card p-4 rounded-xl border border-white/10 outline-none" value={formData.duration} onChange={e => setFormData({...formData, duration: e.target.value})} />
              <input type="text" placeholder="Language" required className="bg-card p-4 rounded-xl border border-white/10 outline-none" value={formData.language} onChange={e => setFormData({...formData, language: e.target.value})} />
              <input type="text" placeholder="Poster URL" required className="bg-card p-4 rounded-xl border border-white/10 outline-none col-span-2" value={formData.posterUrl} onChange={e => setFormData({...formData, posterUrl: e.target.value})} />
              <textarea placeholder="Description" required className="bg-card p-4 rounded-xl border border-white/10 outline-none col-span-2 h-32" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} />
              <input type="text" placeholder="Cast (comma separated)" className="bg-card p-4 rounded-xl border border-white/10 outline-none col-span-2" value={formData.cast} onChange={e => setFormData({...formData, cast: e.target.value})} />
              <input type="date" required className="bg-card p-4 rounded-xl border border-white/10 outline-none" value={formData.releaseDate} onChange={e => setFormData({...formData, releaseDate: e.target.value})} />
              <button disabled={loading} className="btn-primary py-4 col-span-2 flex justify-center items-center">
                {loading ? <Loader2 className="animate-spin" /> : 'Save Movie'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageMovies;
