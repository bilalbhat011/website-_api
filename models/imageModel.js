import mongoose from 'mongoose';

const imageSchema = new mongoose.Schema({
  id: Number,
  url: String,
  title: String,
});

export default mongoose.model('Image', imageSchema);
