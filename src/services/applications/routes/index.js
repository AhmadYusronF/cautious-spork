import { Router } from 'express';
import validate from '../../../middlewares/validate.js';
import authenticateToken from '../../../middlewares/auth.js';
import {
  postApplicationsPayloadScheme,
  putApplicationsPayloadScheme,
} from '../validator/schema.js';
import {
  addApplications,
  deleteApplication,
  editApplications,
  getApplications,
  getApplicationsById,
  getApplicationsByJobId,
  getApplicationsByUserId,
} from '../controller/applications-controller.js';

const router = Router();

router.post(
  '/',
  authenticateToken,
  validate(postApplicationsPayloadScheme),
  addApplications,
);

router.put(
  '/:id',
  authenticateToken,
  validate(putApplicationsPayloadScheme),
  editApplications,
);

router.delete('/:id', authenticateToken, deleteApplication);

router.get('/', authenticateToken, getApplications);
router.get('/:id', authenticateToken, getApplicationsById);
router.get('/user/:userId', authenticateToken, getApplicationsByUserId);
router.get('/job/:jobId', authenticateToken, getApplicationsByJobId);

export default router;
