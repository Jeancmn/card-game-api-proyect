import { Router } from 'express';
import { body } from 'express-validator';
import {
  getAllCities,
  getCityById,
  createCity,
  updateCity,
  deleteCity
} from '../controllers/cityController';

const router = Router();

const cityValidation = [
  body('name').notEmpty().withMessage('Name is required').trim(),
  body('description').optional().trim()
];

router.get('/', getAllCities);
router.get('/:id', getCityById);
router.post('/', cityValidation, createCity);
router.put('/:id', cityValidation, updateCity);
router.delete('/:id', deleteCity);

export default router;
