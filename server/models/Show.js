import mongoose from 'mongoose';

const showSchema = new mongoose.Schema({
  movie: { type: mongoose.Schema.Types.ObjectId, ref: 'Movie', required: true },
  theatre: { type: mongoose.Schema.Types.ObjectId, ref: 'Theatre', required: true },
  screenName: { type: String, required: true },
  date: { type: Date, required: true },
  time: { type: String, required: true },
  price: { type: Number, required: true },
  bookedSeats: [{ type: String }],
  lockedSeats: [{
    seatId: { type: String },
    lockedAt: { type: Date },
  }],
}, { timestamps: true });

const Show = mongoose.model('Show', showSchema);
export default Show;
