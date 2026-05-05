import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchMovies } from '../store/slices/movieSlice';
import MovieCard from '../components/movie/MovieCard';
import { Search } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  const dispatch = useDispatch();
  const { movies, loading } = useSelector((state) => state.movie);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    dispatch(fetchMovies());
  }, [dispatch]);

  const filteredMovies = movies.filter(movie => 
    movie.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    movie.genre.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container mx-auto px-6">
      <div className="flex flex-col items-center mb-16 space-y-6">
        <h1 className="text-5xl md:text-7xl font-black text-center tracking-tighter animate-fade-in">
          Experience Cinema <br /> <span className="text-accent">Like Never Before</span>
        </h1>
        <div className="relative w-full max-w-2xl animate-slide-up">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted w-5 h-5" />
          <input 
            type="text" 
            placeholder="Search movies, genres, or languages..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-card bg-opacity-50 border border-white border-opacity-10 rounded-2xl py-4 pl-12 pr-6 focus:outline-none focus:border-accent transition-all text-lg"
          />
        </div>
      </div>

      <div className="mb-12">
        <div className="flex justify-between items-end mb-8">
          <h2 className="text-3xl font-bold">Now Showing</h2>
          <Link to="/movies" className="text-accent hover:underline font-medium">View all</Link>
        </div>
        
        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="aspect-[2/3] bg-card animate-pulse rounded-2xl"></div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {filteredMovies.slice(0, 8).map((movie) => (
              <MovieCard key={movie._id} movie={movie} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
