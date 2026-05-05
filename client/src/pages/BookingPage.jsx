import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { toggleSeat, clearBooking, createBooking } from '../store/slices/bookingSlice';
import axios from 'axios';
import { Armchair, CheckCircle, Info, CreditCard, Loader2 } from 'lucide-react';

const BookingPage = () => {
  const { showId } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { selectedSeats, loading } = useSelector((state) => state.booking);
  const { user } = useSelector((state) => state.auth);
  const [show, setShow] = useState(null);
  const [fetching, setFetching] = useState(true);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    const fetchShowDetails = async () => {
      try {
        const { data } = await axios.get(`http://localhost:5005/api/shows/${showId}`);
        setShow(data);
      } catch (error) {
        console.error(error);
        navigate('/');
      } finally {
        setFetching(false);
      }
    };

    fetchShowDetails();
    return () => dispatch(clearBooking());
  }, [showId, user, navigate, dispatch]);

  if (fetching) return <div className="h-screen flex items-center justify-center animate-pulse text-2xl font-bold">Initializing Seat Map...</div>;
  if (!show) return null;

  const rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
  const cols = Array.from({ length: 12 }, (_, i) => i + 1);

  const handleBooking = async () => {
    if (selectedSeats.length === 0) return;
    
    try {
      const resultAction = await dispatch(createBooking({
        showId: show._id,
        seats: selectedSeats,
        totalAmount: selectedSeats.length * show.price,
        paymentIntentId: 'pi_mock_' + Math.random().toString(36).substr(2, 9)
      }));

      if (createBooking.fulfilled.match(resultAction)) {
        alert('Booking Successful!');
        navigate('/my-bookings');
      }
    } catch (err) {
      alert('Booking failed. Please try again.');
    }
  };

  return (
    <div className="container mx-auto px-6 max-w-6xl py-10">
      <div className="flex flex-col lg:flex-row gap-16">
        {/* Left Side: Seat Layout */}
        <div className="flex-1 space-y-16">
          <div className="space-y-4">
            <h1 className="text-4xl font-black tracking-tight">{show.movie.title}</h1>
            <p className="text-muted flex items-center space-x-2">
              <span className="bg-accent/10 text-accent px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest">{show.theatre.name}</span>
              <span>•</span>
              <span className="font-medium">{show.time}</span>
              <span>•</span>
              <span className="text-muted">{new Date(show.date).toLocaleDateString()}</span>
            </p>
          </div>

          <div className="relative pt-12 select-none">
            {/* Screen */}
            <div className="w-full h-2 bg-gradient-to-r from-transparent via-accent/40 to-transparent rounded-full mb-24 relative">
              <div className="absolute -top-12 left-1/2 -translate-x-1/2 text-muted uppercase tracking-[1.5em] text-[10px] font-black opacity-50">Cinema Screen</div>
              <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-accent/5 to-transparent blur-3xl -z-10"></div>
            </div>

            {/* Seat Grid */}
            <div className="flex flex-col items-center space-y-4">
              {rows.map(row => (
                <div key={row} className="flex items-center space-x-4">
                  <span className="w-8 text-muted font-black text-xs text-right opacity-30">{row}</span>
                  <div className="flex space-x-3">
                    {cols.map(col => {
                      const seatId = `${row}${col}`;
                      const isBooked = show.bookedSeats.includes(seatId);
                      const isSelected = selectedSeats.includes(seatId);

                      return (
                        <button
                          key={seatId}
                          disabled={isBooked}
                          onClick={() => dispatch(toggleSeat(seatId))}
                          className={`
                            group relative w-9 h-9 rounded-xl transition-all duration-300 transform active:scale-75
                            ${isBooked ? 'bg-white/5 opacity-10 cursor-not-allowed' : 
                              isSelected ? 'bg-accent shadow-[0_0_20px_rgba(225,29,72,0.4)] scale-110' : 
                              'bg-card hover:bg-muted/20 border border-white/5'}
                          `}
                          title={`Seat ${seatId}`}
                        >
                          <Armchair className={`w-4 h-4 mx-auto transition-colors ${isSelected ? 'text-white' : 'text-muted group-hover:text-white'}`} />
                          <span className={`absolute -top-8 left-1/2 -translate-x-1/2 bg-white text-background px-2 py-1 rounded text-[10px] font-black opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-xl ${isBooked ? 'hidden' : ''}`}>
                            {seatId}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                  <span className="w-8 text-muted font-black text-xs opacity-30">{row}</span>
                </div>
              ))}
            </div>

            {/* Legend */}
            <div className="mt-16 flex justify-center items-center space-x-12 text-[10px] font-black uppercase tracking-widest">
              <div className="flex items-center space-x-3 text-muted"><div className="w-4 h-4 bg-card border border-white/5 rounded-md"></div><span>Available</span></div>
              <div className="flex items-center space-x-3 text-accent"><div className="w-4 h-4 bg-accent rounded-md shadow-[0_0_10px_rgba(225,29,72,0.4)]"></div><span>Selected</span></div>
              <div className="flex items-center space-x-3 opacity-20"><div className="w-4 h-4 bg-white/5 rounded-md"></div><span>Booked</span></div>
            </div>
          </div>
        </div>

        {/* Right Side: Enhanced Summary Card */}
        <div className="w-full lg:w-96">
          <div className="glass p-10 rounded-[2.5rem] space-y-10 sticky top-32">
            <div className="space-y-2">
              <h3 className="text-2xl font-black">Booking Details</h3>
              <p className="text-muted text-sm">Secure your seats now</p>
            </div>
            
            <div className="space-y-6">
              <div className="flex justify-between items-center py-4 border-b border-white/5">
                <span className="text-muted text-sm font-medium">Selected Seats</span>
                <div className="flex flex-wrap justify-end gap-2 max-w-[150px]">
                  {selectedSeats.length > 0 ? selectedSeats.map(s => (
                    <span key={s} className="bg-accent/10 text-accent px-2 py-1 rounded text-xs font-bold border border-accent/20 animate-fade-in">{s}</span>
                  )) : <span className="text-muted italic">None</span>}
                </div>
              </div>
              <div className="flex justify-between items-center py-4 border-b border-white/5">
                <span className="text-muted text-sm font-medium">Subtotal</span>
                <span className="font-bold text-lg">${selectedSeats.length * show.price}</span>
              </div>
              <div className="flex justify-between items-center pt-4">
                <span className="text-premium font-black">Total Payable</span>
                <span className="text-4xl font-black text-accent">${selectedSeats.length * show.price}</span>
              </div>
            </div>

            <div className="space-y-4">
              <button 
                onClick={handleBooking}
                disabled={selectedSeats.length === 0 || loading}
                className="w-full btn-primary py-5 flex items-center justify-center space-x-3 disabled:opacity-30 disabled:transform-none group"
              >
                {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : (
                  <>
                    <CreditCard className="w-6 h-6 group-hover:rotate-12 transition-transform" />
                    <span className="text-lg font-black">Pay Now</span>
                  </>
                )}
              </button>
              <div className="flex items-center justify-center space-x-2 text-[10px] text-muted font-bold uppercase tracking-[0.2em]">
                <CheckCircle className="w-3 h-3 text-green-500" />
                <span>Secure Checkout</span>
              </div>
            </div>

            <div className="p-4 bg-white/5 rounded-2xl flex items-start space-x-4">
              <Info className="w-5 h-5 text-accent shrink-0 mt-0.5" />
              <p className="text-[10px] text-muted leading-relaxed uppercase tracking-tighter">
                Tickets are non-refundable once booked. Please double-check your selection before proceeding to payment.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingPage;
