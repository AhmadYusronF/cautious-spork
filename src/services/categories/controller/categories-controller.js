import InvariantError from '../../../exceptions/invariant-error.js';
import NotFoundError from '../../../exceptions/not-found-error.js';
import response from '../../../utils/response.js';
import categoriesRepositories from '../repositories/categories-repositories.js';

export const addCategories = async (req, res, next) => {
  const { name } = req.validated;
  const categories = await categoriesRepositories.addCategories(name);

  if (!categories) {
    return next(new InvariantError('Categories gagal ditambahkan'));
  }

  return response(res, 201, 'Categories berhasil ditambahkan', categories);
};

export const editCategories = async (req, res, next) => {
  const { id } = req.params;
  const { name } = req.validated;

  const categories = await categoriesRepositories.editCategories({ id, name });

  if (!categories) {
    return next(new NotFoundError('Categories tidak ditemukan'));
  }

  return response(res, 200, 'Categories berhasil diperbaruhi', categories);
};

export const deleteCategories = async (req, res, next) => {
  const { id } = req.params;

  const categories = await categoriesRepositories.deleteCategories(id);

  if (!categories) {
    return next(new NotFoundError('Categories tidak ditemukan'));
  }

  return response(res, 200, 'Categories berhasil dihapus');
};

// eslint-disable-next-line no-unused-vars
export const getCategories = async (req, res, next) => {
  const categories = await categoriesRepositories.getCategories();

  return response(res, 200, 'Berhasil mendapatkan semua categories', {
    categories,
  });
};

export const getCategoriesById = async (req, res, next) => {
  const { id } = req.params;

  const categories = await categoriesRepositories.getCategoriesById(id);

  if (!categories) {
    return next(new NotFoundError('Categories tidak ditemukan'));
  }

  return response(res, 200, 'Berhsail mendapatkan categories', categories);
};


