import mongoose from 'mongoose';

const theatreSchema = new mongoose.Schema({
  name: { type: String, required: true },
  location: { type: String, required: true },
  city: { type: String, required: true },
  screens: [{
    name: { type: String, required: true },
    rows: { type: Number, required: true },
    cols: { type: Number, required: true },
  }],
}, { timestamps: true });

const Theatre = mongoose.model('Theatre', theatreSchema);
export default Theatre;
