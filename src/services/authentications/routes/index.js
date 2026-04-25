import { Router } from 'express';
import validate from '../../../middlewares/validate.js';
import {
  deleteAuthenticationPayloadScheme,
  postAuthenticationsPayloadScheme,
  putAuthenticationsPayloadScheme,
} from '../validator/scheme.js';
import {
  login,
  logout,
  refreshToken,
} from '../controller/authentications-controller.js';
import authenticateToken from '../../../middlewares/auth.js';

const router = Router();

router.post('/', validate(postAuthenticationsPayloadScheme), login);
router.put('/', validate(putAuthenticationsPayloadScheme), refreshToken);
router.delete(
  '/',
  authenticateToken,
  validate(deleteAuthenticationPayloadScheme),
  logout,
);

export default router;
