import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useSelector } from 'react-redux';
import { Plus, Trash2, X, Loader2 } from 'lucide-react';

const ManageShows = () => {
  const [shows, setShows] = useState([]);
  const [movies, setMovies] = useState([]);
  const [theatres, setTheatres] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ movie: '', theatre: '', screenName: '', date: '', time: '', price: '' });
  const { user } = useSelector((state) => state.auth);

  const fetchData = async () => {
    const [s, m, t] = await Promise.all([
      axios.get('http://localhost:5005/api/shows'),
      axios.get('http://localhost:5005/api/movies'),
      axios.get('http://localhost:5005/api/theatres')
    ]);
    setShows(s.data);
    setMovies(m.data);
    setTheatres(t.data);
  };

  useEffect(() => { fetchData(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const config = { headers: { Authorization: `Bearer ${user.token}` } };
    try {
      await axios.post('http://localhost:5005/api/shows', formData, config);
      fetchData();
      setShowModal(false);
      setFormData({ movie: '', theatre: '', screenName: '', date: '', time: '', price: '' });
    } catch (err) {
      alert(err.response?.data?.message || 'Error creating show');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this show?')) return;
    const config = { headers: { Authorization: `Bearer ${user.token}` } };
    await axios.delete(`http://localhost:5005/api/shows/${id}`, config);
    fetchData();
  };

  return (
    <div className="container mx-auto px-6 space-y-8">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold">Manage Shows</h2>
        <button onClick={() => setShowModal(true)} className="btn-primary flex items-center space-x-2">
          <Plus className="w-5 h-5" />
          <span>Add Show</span>
        </button>
      </div>

      <div className="glass overflow-hidden rounded-3xl">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-white/5 bg-white/5">
              <th className="px-6 py-4 font-bold">Movie</th>
              <th className="px-6 py-4 font-bold">Theatre</th>
              <th className="px-6 py-4 font-bold">Time</th>
              <th className="px-6 py-4 font-bold text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {shows.map(show => (
              <tr key={show._id} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors">
                <td className="px-6 py-4 font-bold">{show.movie.title}</td>
                <td className="px-6 py-4 text-muted">{show.theatre.name}</td>
                <td className="px-6 py-4 text-muted">{show.time} ({new Date(show.date).toLocaleDateString()})</td>
                <td className="px-6 py-4 text-right">
                  <button onClick={() => handleDelete(show._id)} className="text-accent hover:text-red-400"><Trash2 className="w-5 h-5" /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-background/80 backdrop-blur-sm">
          <div className="glass w-full max-w-lg p-10 rounded-[2.5rem] relative space-y-8 animate-slide-up">
            <button onClick={() => setShowModal(false)} className="absolute top-8 right-8 text-muted hover:text-white"><X /></button>
            <h3 className="text-3xl font-bold">Schedule New Show</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <select required className="w-full bg-card p-4 rounded-xl border border-white/10 outline-none" value={formData.movie} onChange={e => setFormData({...formData, movie: e.target.value})}>
                <option value="">Select Movie</option>
                {movies.map(m => <option key={m._id} value={m._id}>{m.title}</option>)}
              </select>
              <select required className="w-full bg-card p-4 rounded-xl border border-white/10 outline-none" value={formData.theatre} onChange={e => setFormData({...formData, theatre: e.target.value})}>
                <option value="">Select Theatre</option>
                {theatres.map(t => <option key={t._id} value={t._id}>{t.name}</option>)}
              </select>
              <input type="text" placeholder="Screen Name (e.g. Screen 1)" required className="w-full bg-card p-4 rounded-xl border border-white/10 outline-none" value={formData.screenName} onChange={e => setFormData({...formData, screenName: e.target.value})} />
              <div className="grid grid-cols-2 gap-4">
                <input type="date" required className="bg-card p-4 rounded-xl border border-white/10 outline-none" value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} />
                <input type="time" required className="bg-card p-4 rounded-xl border border-white/10 outline-none" value={formData.time} onChange={e => setFormData({...formData, time: e.target.value})} />
              </div>
              <input type="number" placeholder="Price ($)" required className="w-full bg-card p-4 rounded-xl border border-white/10 outline-none" value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} />
              <button disabled={loading} className="w-full btn-primary py-4 flex justify-center items-center">
                {loading ? <Loader2 className="animate-spin" /> : 'Schedule Show'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageShows;
