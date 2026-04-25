import { Router } from 'express';
import authenticateToken from '../../../middlewares/auth.js';
import { getBookmarks } from '../controller/bookmarks-controller.js';

const router = Router();

router.get('/', authenticateToken, getBookmarks);

export default router;
