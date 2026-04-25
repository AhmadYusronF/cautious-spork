import response from '../../../utils/response.js';
import AuthenticationError from '../../../exceptions/authentication-error.js';
import TokenManager from '../../../security/token-manager.js';
import usersRepositories from '../../users/repositories/users-repositories.js';
import authenticationsRepositories from '../repositories/authentications-repositories.js';
import InvariantError from '../../../exceptions/invariant-error.js';

export const login = async (req, res, next) => {
  const { email, password } = req.validated;

  const userId = await usersRepositories.verfiyUserCredentials({
    email,
    password,
  });

  if (!userId) {
    return next(new AuthenticationError('Kredensial yang Anda berikan salah'));
  }

  const accessToken = await TokenManager.generateAccesToken({ userId });

  const refreshToken = await TokenManager.generateRefreshToken({ userId });

  await authenticationsRepositories.addRefreshToken(refreshToken);

  return response(res, 200, 'Authentication berhasil ditambahkan', {
    accessToken,
    refreshToken,
  });
};

export const refreshToken = async (req, res, next) => {
  const { refreshToken } = req.validated;

  const result =
    await authenticationsRepositories.verifyRefreshToken(refreshToken);
  if (!result) {
    return next(new InvariantError('Refresh token tidak valid'));
  }

  const id = TokenManager.verifyRefreshTokey(refreshToken);
  const accessToken = TokenManager.generateAccesToken(id);

  return response(res, 200, 'Acces token berhasil diperbaruhi', {
    accessToken,
  });
};

export const logout = async (req, res, next) => {
  const { refreshToken } = req.validated;

  const result =
    await authenticationsRepositories.verifyRefreshToken(refreshToken);
  if (!result) {
    return next(new InvariantError('Refresh token tidak valid'));
  }

  await authenticationsRepositories.deleteRefreshToken(refreshToken);

  return response(res, 200, 'Refresh token berhasil dihapus');
};
