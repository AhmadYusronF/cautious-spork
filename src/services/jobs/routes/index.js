import { Router } from 'express';
import validate from '../../../middlewares/validate.js';
import authenticateToken from '../../../middlewares/auth.js';
import {
  postJobsPayloadScheme,
  putJobsPayloadScheme,
} from '../validator/scheme.js';
import {
  addJobs,
  deleteJobs,
  editJobs,
  getJobs,
  getJobsByCategoryId,
  getJobsByCompanyId,
  getJobsById,
} from '../controller/jobs-controller.js';
import {
  addBookmark,
  deleteBookmark,
  getBookmarksById,
} from '../../bookmarks/controller/bookmarks-controller.js';

const router = Router();

router.post('/', authenticateToken, validate(postJobsPayloadScheme), addJobs);
router.put('/:id', authenticateToken, validate(putJobsPayloadScheme), editJobs);
router.delete('/:id', authenticateToken, deleteJobs);

router.get('/', getJobs);
router.get('/:id', getJobsById);
router.get('/company/:id', getJobsByCompanyId);
router.get('/category/:id', getJobsByCategoryId);

router.post('/:jobId/bookmark', authenticateToken, addBookmark);
router.get('/:jobId/bookmark/:bookmarkId', authenticateToken, getBookmarksById);
router.delete('/:jobId/bookmark', authenticateToken, deleteBookmark);

export default router;
