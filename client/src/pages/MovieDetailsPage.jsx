import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchMovieDetails } from '../store/slices/movieSlice';
import { fetchShows, setSelectedShow } from '../store/slices/bookingSlice';
import { Clock, Calendar, Star, Info, ChevronRight } from 'lucide-react';

const MovieDetailsPage = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { selectedMovie, loading } = useSelector((state) => state.movie);
  const { shows } = useSelector((state) => state.booking);

  useEffect(() => {
    dispatch(fetchMovieDetails(id));
    dispatch(fetchShows(id));
  }, [dispatch, id]);

  const handleShowSelect = (show) => {
    dispatch(setSelectedShow(show));
    navigate(`/book/${show._id}`);
  };

  if (loading || !selectedMovie) return <div className="h-screen flex items-center justify-center animate-pulse text-2xl font-bold">Loading Cinematic Experience...</div>;

  return (
    <div className="container mx-auto px-6 space-y-16">
      {/* Hero Section */}
      <div className="relative h-[60vh] rounded-3xl overflow-hidden shadow-2xl">
        <img 
          src={selectedMovie.posterUrl} 
          alt={selectedMovie.title} 
          className="w-full h-full object-cover opacity-30 scale-110 blur-sm"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent"></div>
        
        <div className="absolute inset-0 flex items-center px-12 space-x-12">
          <img 
            src={selectedMovie.posterUrl} 
            alt={selectedMovie.title} 
            className="w-64 aspect-[2/3] object-cover rounded-2xl shadow-2xl border-4 border-white border-opacity-10 transform -rotate-3 transition-transform hover:rotate-0"
          />
          <div className="space-y-6 flex-1">
            <h1 className="text-6xl font-black tracking-tighter">{selectedMovie.title}</h1>
            <div className="flex items-center space-x-6 text-lg">
              <div className="flex items-center space-x-2 bg-accent/20 px-3 py-1 rounded-full border border-accent/30">
                <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                <span className="font-bold">{selectedMovie.rating}</span>
              </div>
              <div className="flex items-center space-x-2 text-muted">
                <Clock className="w-5 h-5" />
                <span>{Math.floor(selectedMovie.duration / 60)}h {selectedMovie.duration % 60}m</span>
              </div>
              <div className="flex items-center space-x-2 text-muted">
                <Info className="w-5 h-5" />
                <span>{selectedMovie.genre}</span>
              </div>
            </div>
            <p className="text-xl text-muted max-w-3xl leading-relaxed">{selectedMovie.description}</p>
          </div>
        </div>
      </div>

      {/* Show Timings */}
      <div className="space-y-8">
        <h2 className="text-3xl font-bold border-l-4 border-accent pl-4">Available Shows</h2>
        <div className="grid gap-6">
          {shows.length === 0 ? (
            <p className="text-muted italic">No shows available for this movie right now.</p>
          ) : (
            shows.map((show) => (
              <div key={show._id} className="glass p-8 rounded-3xl flex flex-col md:flex-row justify-between items-center group hover:border-accent/50 transition-all duration-500">
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold">{show.theatre.name}</h3>
                  <p className="text-muted">{show.theatre.location}, {show.theatre.city} • {show.screenName}</p>
                </div>
                <div className="flex items-center space-x-8 mt-6 md:mt-0">
                  <div className="text-center">
                    <p className="text-xs text-muted uppercase tracking-widest mb-1">Date</p>
                    <p className="font-bold text-lg">{new Date(show.date).toLocaleDateString()}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-xs text-muted uppercase tracking-widest mb-1">Price</p>
                    <p className="font-bold text-lg text-accent">${show.price}</p>
                  </div>
                  <button 
                    onClick={() => handleShowSelect(show)}
                    className="flex items-center space-x-2 bg-premium text-background px-8 py-3 rounded-xl font-bold hover:bg-accent hover:text-white transition-all transform group-hover:translate-x-2"
                  >
                    <span>{show.time}</span>
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default MovieDetailsPage;
