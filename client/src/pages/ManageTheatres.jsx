import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useSelector } from 'react-redux';
import { Plus, Trash2, X, Loader2, MapPin } from 'lucide-react';

const ManageTheatres = () => {
  const [theatres, setTheatres] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ name: '', location: '', city: '', screens: [{ name: 'Screen 1', rows: 10, cols: 10 }] });
  const { user } = useSelector((state) => state.auth);

  const fetchTheatres = async () => {
    const { data } = await axios.get('http://localhost:5005/api/theatres');
    setTheatres(data);
  };

  useEffect(() => { fetchTheatres(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const config = { headers: { Authorization: `Bearer ${user.token}` } };
    try {
      await axios.post('http://localhost:5005/api/theatres', formData, config);
      fetchTheatres();
      setShowModal(false);
      setFormData({ name: '', location: '', city: '', screens: [{ name: 'Screen 1', rows: 10, cols: 10 }] });
    } catch (err) {
      alert(err.response?.data?.message || 'Error creating theatre');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this theatre?')) return;
    const config = { headers: { Authorization: `Bearer ${user.token}` } };
    await axios.delete(`http://localhost:5005/api/theatres/${id}`, config);
    fetchTheatres();
  };

  return (
    <div className="container mx-auto px-6 space-y-8">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold">Manage Theatres</h2>
        <button onClick={() => setShowModal(true)} className="btn-primary flex items-center space-x-2">
          <Plus className="w-5 h-5" />
          <span>Add Theatre</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {theatres.map(theatre => (
          <div key={theatre._id} className="glass p-8 rounded-3xl space-y-6 group">
            <div className="flex justify-between items-start">
              <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-muted">
                <MapPin className="w-6 h-6" />
              </div>
              <button onClick={() => handleDelete(theatre._id)} className="text-muted hover:text-accent transition-colors">
                <Trash2 className="w-5 h-5" />
              </button>
            </div>
            <div>
              <h3 className="text-2xl font-bold">{theatre.name}</h3>
              <p className="text-muted">{theatre.location}, {theatre.city}</p>
            </div>
            <div className="pt-4 border-t border-white/5 flex justify-between items-center">
              <span className="text-sm font-medium text-muted uppercase tracking-widest">{theatre.screens.length} Screens</span>
              <div className="flex -space-x-2">
                {theatre.screens.map((s, i) => (
                  <div key={i} className="w-8 h-8 rounded-full bg-accent border-2 border-background flex items-center justify-center text-[10px] font-bold">
                    {i+1}
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-background/80 backdrop-blur-sm">
          <div className="glass w-full max-w-lg p-10 rounded-[2.5rem] relative space-y-8 animate-slide-up">
            <button onClick={() => setShowModal(false)} className="absolute top-8 right-8 text-muted hover:text-white"><X /></button>
            <h3 className="text-3xl font-bold">Add New Theatre</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <input type="text" placeholder="Theatre Name" required className="w-full bg-card p-4 rounded-xl border border-white/10 outline-none" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
              <input type="text" placeholder="Location" required className="w-full bg-card p-4 rounded-xl border border-white/10 outline-none" value={formData.location} onChange={e => setFormData({...formData, location: e.target.value})} />
              <input type="text" placeholder="City" required className="w-full bg-card p-4 rounded-xl border border-white/10 outline-none" value={formData.city} onChange={e => setFormData({...formData, city: e.target.value})} />
              <div className="p-6 bg-white/5 rounded-2xl space-y-4">
                <p className="text-sm font-bold uppercase tracking-widest">Initial Screen Config</p>
                <div className="grid grid-cols-2 gap-4">
                  <input type="number" placeholder="Rows" className="bg-card p-4 rounded-xl border border-white/10 outline-none" value={formData.screens[0].rows} onChange={e => {
                    const sc = [...formData.screens]; sc[0].rows = e.target.value; setFormData({...formData, screens: sc});
                  }} />
                  <input type="number" placeholder="Cols" className="bg-card p-4 rounded-xl border border-white/10 outline-none" value={formData.screens[0].cols} onChange={e => {
                    const sc = [...formData.screens]; sc[0].cols = e.target.value; setFormData({...formData, screens: sc});
                  }} />
                </div>
              </div>
              <button disabled={loading} className="w-full btn-primary py-4 flex justify-center items-center">
                {loading ? <Loader2 className="animate-spin" /> : 'Save Theatre'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageTheatres;
