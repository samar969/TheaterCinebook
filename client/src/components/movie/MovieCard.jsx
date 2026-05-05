import React from 'react';
import { Link } from 'react-router-dom';
import { Star } from 'lucide-react';

const MovieCard = ({ movie }) => {
  return (
    <Link to={`/movie/${movie._id}`} className="group relative block animate-slide-up">
      <div className="relative aspect-[2/3] rounded-2xl overflow-hidden card-hover">
        <img 
          src={movie.posterUrl} 
          alt={movie.title} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        
        <div className="absolute top-4 right-4 bg-black bg-opacity-60 backdrop-blur-md px-2 py-1 rounded-lg flex items-center space-x-1 border border-white border-opacity-10">
          <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
          <span className="text-sm font-bold">{movie.rating}</span>
        </div>
      </div>
      
      <div className="mt-4 space-y-1">
        <h3 className="text-xl font-bold group-hover:text-accent transition-colors truncate">{movie.title}</h3>
        <div className="flex items-center text-muted text-sm space-x-2">
          <span>{movie.genre}</span>
          <span>•</span>
          <span>{movie.language}</span>
        </div>
      </div>
    </Link>
  );
};

export default MovieCard;
