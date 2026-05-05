import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import connectDB from '../config/db.js';
import User from '../models/User.js';
import Movie from '../models/Movie.js';
import Theatre from '../models/Theatre.js';
import Show from '../models/Show.js';

dotenv.config();
connectDB();

const importData = async () => {
  try {
    await User.deleteMany();
    await Movie.deleteMany();
    await Theatre.deleteMany();
    await Show.deleteMany();

    const salt = await bcrypt.genSalt(10);
    const password = await bcrypt.hash('123456', salt);

    const createdUsers = await User.insertMany([
      { name: 'Admin User', email: 'admin@example.com', password, isAdmin: true },
      { name: 'John Doe', email: 'john@example.com', password, isAdmin: false }
    ]);

    const adminUser = createdUsers[0]._id;

    const movies = await Movie.insertMany([
      {
        title: 'Inception',
        description: 'A thief who steals corporate secrets through the use of dream-sharing technology.',
        duration: 148,
        genre: 'Sci-Fi',
        language: 'English',
        releaseDate: new Date('2010-07-16'),
        posterUrl: 'https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg',
        cast: ['Leonardo DiCaprio', 'Joseph Gordon-Levitt'],
        rating: 8.8,
      },
      {
        title: 'Interstellar',
        description: 'A team of explorers travel through a wormhole in space in an attempt to ensure humanity\'s survival.',
        duration: 169,
        genre: 'Sci-Fi',
        language: 'English',
        releaseDate: new Date('2014-11-07'),
        posterUrl: 'https://image.tmdb.org/t/p/w500/gEU2QlsUUQYKnngvlIQrJWgj15H.jpg',
        cast: ['Matthew McConaughey', 'Anne Hathaway'],
        rating: 8.6,
      },
      {
        title: 'The Dark Knight',
        description: 'When the menace known as the Joker wreaks havoc and chaos on the people of Gotham.',
        duration: 152,
        genre: 'Action',
        language: 'English',
        releaseDate: new Date('2008-07-18'),
        posterUrl: 'https://image.tmdb.org/t/p/w500/qJ2tW6P6r3j70VfhC6ZzSqnqZue.jpg',
        cast: ['Christian Bale', 'Heath Ledger'],
        rating: 9.0,
      },
      {
        title: 'Oppenheimer',
        description: 'The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb.',
        duration: 180,
        genre: 'Biography',
        language: 'English',
        releaseDate: new Date('2023-07-21'),
        posterUrl: 'https://image.tmdb.org/t/p/w500/8GxvynZTMBLS91Zmgf2vZzMBYqv.jpg',
        cast: ['Cillian Murphy', 'Emily Blunt'],
        rating: 8.5,
      },
      {
        title: 'Spider-Man: Across the Spider-Verse',
        description: 'Miles Morales catapults across the Multiverse, where he encounters a team of Spider-People.',
        duration: 140,
        genre: 'Animation',
        language: 'English',
        releaseDate: new Date('2023-06-02'),
        posterUrl: 'https://image.tmdb.org/t/p/w500/8VtB9C9vB7jRkbni9qrglqug4D8.jpg',
        cast: ['Shameik Moore', 'Hailee Steinfeld'],
        rating: 8.9,
      }
    ]);

    const theatres = await Theatre.insertMany([
      {
        name: 'PVR Cinemas',
        location: 'Downtown Mall',
        city: 'New York',
        screens: [
          { name: 'Screen 1', rows: 10, cols: 10 },
          { name: 'Screen 2', rows: 8, cols: 12 },
        ]
      },
      {
        name: 'AMC Empire 25',
        location: 'Times Square',
        city: 'New York',
        screens: [
          { name: 'IMAX', rows: 12, cols: 15 },
          { name: 'Dolby Cinema', rows: 10, cols: 12 },
        ]
      },
      {
        name: 'Regal Cinemas',
        location: 'Union Square',
        city: 'San Francisco',
        screens: [
          { name: 'Main Hall', rows: 15, cols: 20 },
        ]
      }
    ]);

    // Create shows for all movies in different theatres
    for (const movie of movies) {
      for (let i = 0; i < 2; i++) {
        const theatre = theatres[Math.floor(Math.random() * theatres.length)];
        await Show.create({
          movie: movie._id,
          theatre: theatre._id,
          screenName: theatre.screens[0].name,
          date: new Date('2026-06-01'),
          time: i === 0 ? '14:00' : '19:30',
          price: 15 + Math.floor(Math.random() * 10),
          bookedSeats: []
        });
      }
    }

    console.log('Data Imported!');
    process.exit();
  } catch (error) {
    console.error(`Error with data import: ${error}`);
    process.exit(1);
  }
};

importData();
