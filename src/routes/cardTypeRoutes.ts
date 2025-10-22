import { Router } from 'express';
import { body } from 'express-validator';
import {
  getAllCardTypes,
  getCardTypeById,
  createCardType,
  updateCardType,
  deleteCardType
} from '../controllers/cardTypeController';

const router = Router();

const cardTypeValidation = [
  body('name').notEmpty().withMessage('Name is required').trim(),
  body('element').notEmpty().withMessage('Element is required').trim(),
  body('description').optional().trim()
];

router.get('/', getAllCardTypes);
router.get('/:id', getCardTypeById);
router.post('/', cardTypeValidation, createCardType);
router.put('/:id', cardTypeValidation, updateCardType);
router.delete('/:id', deleteCardType);

export default router;
