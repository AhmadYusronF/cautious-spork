import NotFoundError from '../../../exceptions/not-found-error.js';
import response from '../../../utils/response.js';
import profileRepositories from '../repositories/profile-repositories.js';

export const getProfile = async (req, res, next) => {
  const id = req.user;

  const profile = await profileRepositories.getProfile(id);

  if (!profile) {
    return next(new NotFoundError('Profile tidak ditemukan'));
  }

  return response(res, 200, 'Berhasil mendapatkan Profile', profile);
};

export const getProfileApplications = async (req, res, next) => {
  const id = req.user;

  const applications = await profileRepositories.getProfileApplications(id);

  if (!applications) {
    return next(new NotFoundError('Application tidak ditemukan'));
  }

  return response(res, 200, 'Berhasil mendapatkan semua applications', {
    applications,
  });
};

export const getProfileBookmarks = async (req, res, next) => {
  const id = req.user;

  const bookmarks = await profileRepositories.getProfileBookmarks(id);

  if (!bookmarks) {
    return next(new NotFoundError('Bookmart tidak ditemukan'));
  }

  return response(res, 200, 'Berhasil mendapatkan semua bookmarks', {
    bookmarks,
  });
};
