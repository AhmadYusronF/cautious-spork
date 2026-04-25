import { Router } from 'express';
import authenticateToken from '../../../middlewares/auth.js';
import {
  getProfile,
  getProfileApplications,
  getProfileBookmarks,
} from '../controller/profile-controller.js';

const router = Router();

router.get('/', authenticateToken, getProfile);
router.get('/applications', authenticateToken, getProfileApplications);
router.get('/bookmarks', authenticateToken, getProfileBookmarks);

export default router;
