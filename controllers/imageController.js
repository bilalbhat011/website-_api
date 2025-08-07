import Image from '../models/imageModel.js';

// POST: Add 3 images
export const addImages = async (req, res) => {
  try {
    const images = req.body;
    const saved = await Image.insertMany(images);
    res.status(201).json(saved);
  } catch (error) {
    res.status(500).json({ message: 'Error saving images', error });
  }
};

// GET: All images
export const getImages = async (req, res) => {
  try {
    const images = await Image.find();
    res.json(images);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching images', error });
  }
};

// PUT: Update image URL by ID
export const updateImage = async (req, res) => {
  try {
    const { id } = req.params;
    const { url, title } = req.body;
    const updated = await Image.findOneAndUpdate(
      { id: parseInt(id) },
      { url, title },
      { new: true }
    );
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: 'Error updating image', error });
  }
};
