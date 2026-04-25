import { Router } from 'express';
import validate from '../../../middlewares/validate.js';
import {
  postCompaniesPayloadScheme,
  putCompaniesPayloadScheme,
} from '../validator/scheme.js';
import {
  addCompanies,
  deleteCompanies,
  editCompanies,
  getCompanies,
  getCompaniesById,
} from '../controller/companies-controller.js';
import authenticateToken from '../../../middlewares/auth.js';

const router = Router();

router.get('/', getCompanies);

router.get('/:id', getCompaniesById);

router.post(
  '/',
  authenticateToken,
  validate(postCompaniesPayloadScheme),
  addCompanies,
);

router.put(
  '/:id',
  authenticateToken,
  validate(putCompaniesPayloadScheme),
  editCompanies,
);

router.delete('/:id', authenticateToken, deleteCompanies);

export default router;
