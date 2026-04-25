import jwt from 'jsonwebtoken';
import InvariantError from '../exceptions/invariant-error.js';

const TokenManager = {
  generateAccesToken: (payload) =>
    jwt.sign(payload, process.env.ACCESS_TOKEN_KEY, { expiresIn: '3h' }),
  generateRefreshToken: (payload) =>
    jwt.sign(payload, process.env.REFRESH_TOKEN_KEY),
  verify: (accessToken, secret) => {
    try {
      const payLoad = jwt.verify(accessToken, secret);
      return payLoad;
    } catch (error) {
      console.log(error);
      throw new InvariantError('Access token tidak valid');
    }
  },
  verifyRefreshTokey: (refreshToken) => {
    try {
      const payLoad = jwt.verify(refreshToken, process.env.REFRESH_TOKEN_KEY);

      return payLoad;
    } catch (error) {
      console.log(error);
      throw new InvariantError('Refresh token tidak valid');
    }
  },
};

export default TokenManager;
