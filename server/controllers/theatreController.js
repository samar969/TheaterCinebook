import Theatre from '../models/Theatre.js';

export const getTheatres = async (req, res) => {
  try {
    const theatres = await Theatre.find({});
    res.json(theatres);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getTheatreById = async (req, res) => {
  try {
    const theatre = await Theatre.findById(req.params.id);
    if (theatre) {
      res.json(theatre);
    } else {
      res.status(404).json({ message: 'Theatre not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createTheatre = async (req, res) => {
  try {
    const theatre = new Theatre(req.body);
    const createdTheatre = await theatre.save();
    res.status(201).json(createdTheatre);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const updateTheatre = async (req, res) => {
  try {
    const theatre = await Theatre.findById(req.params.id);
    if (theatre) {
      Object.assign(theatre, req.body);
      const updatedTheatre = await theatre.save();
      res.json(updatedTheatre);
    } else {
      res.status(404).json({ message: 'Theatre not found' });
    }
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const deleteTheatre = async (req, res) => {
  try {
    const theatre = await Theatre.findByIdAndDelete(req.params.id);
    if (theatre) {
      res.json({ message: 'Theatre removed' });
    } else {
      res.status(404).json({ message: 'Theatre not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
