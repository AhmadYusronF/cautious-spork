import InvariantError from '../../../exceptions/invariant-error.js';
import NotFoundError from '../../../exceptions/not-found-error.js';
import response from '../../../utils/response.js';
import bookmarksRepositories from '../repositories/bookmarks-repositories.js';

export const addBookmark = async (req, res, next) => {
  const { jobId } = req.params;
  const { userId } = req.user;
  const bookmark = await bookmarksRepositories.addBookmark({ jobId, userId });

  if (!bookmark) {
    return next(new InvariantError('Bookmark gagal ditambahkan'));
  }

  return response(res, 201, 'Boomkar berhasil ditambahkan', bookmark);
};

export const deleteBookmark = async (req, res, next) => {
  const { userId } = req.user;

  const bookmark = await bookmarksRepositories.deleteBookmark(userId);
  if (!bookmark) {
    return next(new NotFoundError('Bookmark tidak ditemukan'));
  }

  return response(res, 200, 'Bookmark berhasil dihapus');
};

// eslint-disable-next-line no-unused-vars
export const getBookmarks = async (req, res, next) => {
  const bookmarks = await bookmarksRepositories.getBookmarks();

  return response(res, 200, 'Berhasil mendapatkan semua bookmark', {
    bookmarks,
  });
};

export const getBookmarksById = async (req, res, next) => {
  const { bookmarkId } = req.params;
  const bookmark = await bookmarksRepositories.getBookmarksById(bookmarkId);

  if (!bookmark) {
    return next(new NotFoundError('Bookmark tidak ditemukan'));
  }

  return response(res, 200, 'Berhasil mendapatkan bookmark', bookmark);
};
