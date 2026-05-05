import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchMovies } from '../store/slices/movieSlice';
import MovieCard from '../components/movie/MovieCard';
import { Filter, Search } from 'lucide-react';

const Movies = () => {
  const dispatch = useDispatch();
  const { movies, loading } = useSelector((state) => state.movie);
  const [searchTerm, setSearchTerm] = useState('');
  const [genreFilter, setGenreFilter] = useState('All');

  useEffect(() => {
    dispatch(fetchMovies());
  }, [dispatch]);

  const genres = ['All', ...new Set(movies.map(m => m.genre))];

  const filteredMovies = movies.filter(movie => {
    const matchesSearch = movie.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesGenre = genreFilter === 'All' || movie.genre === genreFilter;
    return matchesSearch && matchesGenre;
  });

  return (
    <div className="container mx-auto px-6 py-8 space-y-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <h1 className="text-4xl font-black tracking-tighter">Explore <span className="text-accent">Movies</span></h1>
        
        <div className="flex flex-col md:flex-row gap-4 w-full md:w-auto">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted w-4 h-4" />
            <input 
              type="text" 
              placeholder="Search..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-card border border-white/10 rounded-xl py-2 pl-10 pr-4 focus:border-accent outline-none"
            />
          </div>
          <div className="flex items-center space-x-2 bg-card border border-white/10 rounded-xl px-4 py-2">
            <Filter className="w-4 h-4 text-muted" />
            <select 
              className="bg-transparent outline-none text-sm"
              value={genreFilter}
              onChange={(e) => setGenreFilter(e.target.value)}
            >
              {genres.map(g => <option key={g} value={g}>{g}</option>)}
            </select>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {filteredMovies.map((movie) => (
          <MovieCard key={movie._id} movie={movie} />
        ))}
      </div>
    </div>
  );
};

export default Movies;
