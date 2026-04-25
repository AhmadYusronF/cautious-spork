import InvariantError from '../../../exceptions/invariant-error.js';
import NotFoundError from '../../../exceptions/not-found-error.js';
import response from '../../../utils/response.js';
import companiesRepositories from '../repositories/companies-repositories.js';

export const addCompanies = async (req, res, next) => {
  const { name, location, description } = req.validated;

  const companies = await companiesRepositories.addCompanies({
    name,
    location,
    description,
  });

  if (!companies) {
    return next(new InvariantError('Companies gagal ditambahkan'));
  }

  return response(res, 201, 'Companies berhasil ditambahkan', companies);
};

export const editCompanies = async (req, res, next) => {
  const { id } = req.params;

  const { name, location, description } = req.validated;
  const companies = await companiesRepositories.editCompanies({
    id,
    name,
    location,
    description,
  });

  if (!companies) {
    return next(new NotFoundError('Companies tidak ditemukan'));
  }

  return response(res, 200, 'Companies berhasil diperbaruhi', companies);
};

export const deleteCompanies = async (req, res, next) => {
  const { id } = req.params;
  const deletedCompanies = await companiesRepositories.deleteCompanies(id);
  if (!deletedCompanies) {
    return next(new NotFoundError('Companies tidak ditemukan'));
  }

  return response(res, 200, 'Comapnies berhasil dihapus');
};

// eslint-disable-next-line no-unused-vars
export const getCompanies = async (req, res, next) => {
  const companies = await companiesRepositories.getCompanies();

  return response(res, 200, 'Berhasil mendapatkan semua companies', {
    companies,
  });
};

export const getCompaniesById = async (req, res, next) => {
  const { id } = req.params;

  const companies = await companiesRepositories.getCompaniesById(id);

  if (!companies) {
    return next(new NotFoundError('Companies tidak ditemukan'));
  }

  return response(res, 200, 'Companies berhasil ditemukan', companies);
};
