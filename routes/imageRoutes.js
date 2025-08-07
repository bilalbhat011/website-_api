import express from 'express';
import { addImages, getImages, updateImage } from '../controllers/imageController.js';

const router = express.Router();

router.post('/add', addImages);          // 3 images add karne ke liye
router.get('/', getImages);              // All images fetch karne ke liye
router.put('/:id', updateImage);         // Specific image update karne ke liye

export default router;
