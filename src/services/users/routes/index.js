import { Router } from 'express';
import validate from '../../../middlewares/validate.js';
import { createUser, getUserById } from '../controller/users-controller.js';
import { userPayloadSchema } from '../validator/schema.js';

const router = Router();

router.post('/', validate(userPayloadSchema), createUser);
router.get('/:id', getUserById);

export default router;
