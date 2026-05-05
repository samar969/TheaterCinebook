import React from 'react';
import { Link } from 'react-router-dom';
import { Film, MapPin, Play, Users, BarChart3 } from 'lucide-react';

const AdminDashboard = () => {
  const stats = [
    { label: 'Total Movies', value: '12', icon: Film, color: 'text-blue-500' },
    { label: 'Theatres', value: '5', icon: MapPin, color: 'text-green-500' },
    { label: 'Active Shows', value: '48', icon: Play, color: 'text-accent' },
    { label: 'Total Users', value: '120', icon: Users, color: 'text-purple-500' },
  ];

  return (
    <div className="container mx-auto px-6 space-y-12">
      <div className="space-y-2">
        <h1 className="text-5xl font-black tracking-tighter">Admin <span className="text-accent">Control Center</span></h1>
        <p className="text-muted">Manage your cinematic empire with ease</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {stats.map((stat, i) => (
          <div key={i} className="glass p-8 rounded-3xl space-y-4">
            <div className={`p-3 rounded-2xl bg-white/5 w-fit ${stat.color}`}>
              <stat.icon className="w-8 h-8" />
            </div>
            <div>
              <p className="text-muted text-sm font-medium uppercase tracking-widest">{stat.label}</p>
              <p className="text-4xl font-black">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Management Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <Link to="/admin/movies" className="glass p-10 rounded-[2.5rem] space-y-4 group hover:border-accent transition-all duration-500">
          <div className="w-16 h-16 rounded-2xl bg-accent/20 flex items-center justify-center text-accent group-hover:scale-110 transition-transform">
            <Film className="w-8 h-8" />
          </div>
          <h3 className="text-2xl font-bold">Manage Movies</h3>
          <p className="text-muted">Add, edit or remove movies from the library</p>
        </Link>

        <Link to="/admin/theatres" className="glass p-10 rounded-[2.5rem] space-y-4 group hover:border-accent transition-all duration-500">
          <div className="w-16 h-16 rounded-2xl bg-green-500/20 flex items-center justify-center text-green-500 group-hover:scale-110 transition-transform">
            <MapPin className="w-8 h-8" />
          </div>
          <h3 className="text-2xl font-bold">Manage Theatres</h3>
          <p className="text-muted">Configure theatres, screens and seat layouts</p>
        </Link>

        <Link to="/admin/shows" className="glass p-10 rounded-[2.5rem] space-y-4 group hover:border-accent transition-all duration-500">
          <div className="w-16 h-16 rounded-2xl bg-blue-500/20 flex items-center justify-center text-blue-500 group-hover:scale-110 transition-transform">
            <Play className="w-8 h-8" />
          </div>
          <h3 className="text-2xl font-bold">Manage Shows</h3>
          <p className="text-muted">Schedule movies in theatres and set pricing</p>
        </Link>
      </div>
    </div>
  );
};

export default AdminDashboard;
