import { Router } from 'express';
import validate from '../../../middlewares/validate.js';
import authenticateToken from '../../../middlewares/auth.js';
import {
  addCategories,
  deleteCategories,
  editCategories,
  getCategories,
  getCategoriesById,
} from '../controller/categories-controller.js';
import { categoriesPayloadScheme } from '../validator/scheme.js';

const router = Router();

router.post(
  '/',
  authenticateToken,
  validate(categoriesPayloadScheme),
  addCategories,
);

router.put(
  '/:id',
  authenticateToken,
  validate(categoriesPayloadScheme),
  editCategories,
);

router.delete('/:id', authenticateToken, deleteCategories);

router.get('/', getCategories);

router.get('/:id', getCategoriesById);

export default router;
