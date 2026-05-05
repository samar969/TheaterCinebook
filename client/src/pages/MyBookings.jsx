import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useSelector } from 'react-redux';
import { Ticket, Calendar, MapPin, CheckCircle2 } from 'lucide-react';

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useSelector((state) => state.auth);

  useEffect(() => {
    const fetchMyBookings = async () => {
      try {
        const config = { headers: { Authorization: `Bearer ${user.token}` } };
        const { data } = await axios.get('http://localhost:5005/api/bookings/mybookings', config);
        setBookings(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    if (user) fetchMyBookings();
  }, [user]);

  if (loading) return <div className="container mx-auto px-6 py-20 text-center animate-pulse font-bold text-xl">Retrieving your tickets...</div>;

  return (
    <div className="container mx-auto px-6 max-w-4xl space-y-12">
      <div className="space-y-2">
        <h1 className="text-5xl font-black tracking-tighter">Your <span className="text-accent">Bookings</span></h1>
        <p className="text-muted">Keep track of your upcoming cinematic adventures</p>
      </div>

      {bookings.length === 0 ? (
        <div className="glass p-20 rounded-3xl text-center space-y-6">
          <Ticket className="w-20 h-20 text-muted mx-auto opacity-20" />
          <p className="text-xl text-muted">You haven't booked any movies yet.</p>
        </div>
      ) : (
        <div className="grid gap-8">
          {bookings.map((booking) => (
            <div key={booking._id} className="relative glass p-10 rounded-[2rem] flex flex-col md:flex-row gap-10 overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-accent opacity-[0.03] rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-1000"></div>
              
              <img 
                src={booking.show.movie.posterUrl} 
                alt={booking.show.movie.title} 
                className="w-40 aspect-[2/3] object-cover rounded-2xl shadow-xl"
              />

              <div className="flex-1 space-y-6">
                <div className="flex justify-between items-start">
                  <div className="space-y-1">
                    <h3 className="text-3xl font-black tracking-tight">{booking.show.movie.title}</h3>
                    <div className="flex items-center text-accent space-x-2 font-bold uppercase text-xs tracking-widest">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Booking Confirmed</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-muted uppercase tracking-widest mb-1">Total Paid</p>
                    <p className="text-2xl font-black text-accent">${booking.totalAmount}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-8">
                  <div className="space-y-1">
                    <p className="flex items-center text-muted text-sm space-x-2">
                      <Calendar className="w-4 h-4" />
                      <span>Date & Time</span>
                    </p>
                    <p className="font-bold">{new Date(booking.show.date).toDateString()} at {booking.show.time}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="flex items-center text-muted text-sm space-x-2">
                      <MapPin className="w-4 h-4" />
                      <span>Location</span>
                    </p>
                    <p className="font-bold">{booking.show.theatre.name}</p>
                  </div>
                </div>

                <div className="pt-6 border-t border-white/5 flex justify-between items-center">
                  <div className="space-y-1">
                    <p className="text-xs text-muted uppercase tracking-widest">Seats</p>
                    <div className="flex gap-2">
                      {booking.seats.map(seat => (
                        <span key={seat} className="bg-card px-3 py-1 rounded-lg text-sm font-bold border border-white/5">{seat}</span>
                      ))}
                    </div>
                  </div>
                  <div className="text-right space-y-1">
                    <p className="text-xs text-muted uppercase tracking-widest">Booking ID</p>
                    <p className="font-mono text-xs opacity-50">{booking._id}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyBookings;
