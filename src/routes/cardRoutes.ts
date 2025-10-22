import { Router } from 'express';
import { body } from 'express-validator';
import {
  getAllCards,
  getCardById,
  createCard,
  updateCard,
  deleteCard,
  getCardsByType,
  getCardsByCity,
  getCardsByPowerRange
} from '../controllers/cardController';

const router = Router();

// Validaciones para crear/actualizar cartas
const cardValidation = [
  body('name').notEmpty().withMessage('Name is required').trim(),
  body('card_type_id').isInt({ min: 1 }).withMessage('Valid card type ID is required'),
  body('power_level').isInt({ min: 0, max: 10000 }).withMessage('Power level must be between 0 and 10000'),
  body('city_id').isInt({ min: 1 }).withMessage('Valid city ID is required'),
  body('image_url').isURL().withMessage('Valid image URL is required'),
  body('description').optional().trim()
];

// Rutas principales
router.get('/', getAllCards);
router.get('/:id', getCardById);
router.post('/', cardValidation, createCard);
router.put('/:id', cardValidation, updateCard);
router.delete('/:id', deleteCard);

// Rutas de filtrado
router.get('/filter/type/:typeId', getCardsByType);
router.get('/filter/city/:cityId', getCardsByCity);
router.get('/filter/power/:min/:max', getCardsByPowerRange);

export default router;
