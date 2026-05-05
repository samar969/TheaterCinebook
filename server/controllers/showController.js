import Show from '../models/Show.js';

export const getShows = async (req, res) => {
  try {
    const { movie, theatre } = req.query;
    let query = {};
    if (movie) query.movie = movie;
    if (theatre) query.theatre = theatre;

    const shows = await Show.find(query).populate('movie').populate('theatre');
    res.json(shows);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getShowById = async (req, res) => {
  try {
    const show = await Show.findById(req.params.id).populate('movie').populate('theatre');
    if (show) {
      res.json(show);
    } else {
      res.status(404).json({ message: 'Show not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createShow = async (req, res) => {
  try {
    const show = new Show(req.body);
    const createdShow = await show.save();
    res.status(201).json(createdShow);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const updateShow = async (req, res) => {
  try {
    const show = await Show.findById(req.params.id);
    if (show) {
      Object.assign(show, req.body);
      const updatedShow = await show.save();
      res.json(updatedShow);
    } else {
      res.status(404).json({ message: 'Show not found' });
    }
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const deleteShow = async (req, res) => {
  try {
    const show = await Show.findByIdAndDelete(req.params.id);
    if (show) {
      res.json({ message: 'Show removed' });
    } else {
      res.status(404).json({ message: 'Show not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
