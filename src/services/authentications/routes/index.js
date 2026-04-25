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

const router = Router();

router.post('/', validate(postAuthenticationsPayloadScheme), login);
router.put('/', validate(putAuthenticationsPayloadScheme), refreshToken);
router.delete('/', validate(deleteAuthenticationPayloadScheme), logout);

export default router;
