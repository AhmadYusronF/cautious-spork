import response from '../../../utils/response.js';
import jobsRepositories from '../repositories/jobs-repositories.js';
import InvariantError from '../../../exceptions/invariant-error.js';
import NotFoundError from '../../../exceptions/not-found-error.js';

export const addJobs = async (req, res, next) => {
  const {
    company_id: companyId,
    category_id: categoryId,
    title,
    description,
    job_type: jobType,
    experience_level: experienceLevel,
    location_type: locationType,
    location_city: locationCity,
    salary_min: salaryMin,
    salary_max: salaryMax,
    is_salary_visible: salaryVisible,
    status,
  } = req.validated;

  const jobs = await jobsRepositories.addJobs({
    companyId,
    categoryId,
    title,
    description,
    jobType,
    experienceLevel,
    locationType,
    locationCity,
    salaryMin,
    salaryMax,
    salaryVisible,
    status,
  });

  if (!jobs) {
    return next(new InvariantError('Jobs gagal ditambahkan'));
  }

  return response(res, 201, 'Jobs berhasil ditambahkan', jobs);
};

export const editJobs = async (req, res, next) => {
  const { id } = req.params;
  const { title, description, salary_max: salaryMax } = req.validated;

  const jobs = await jobsRepositories.editJobs({
    id,
    title,
    description,
    salaryMax,
  });

  if (!jobs) {
    return next(new NotFoundError('Jobs tidak ditemukan'));
  }

  return response(res, 200, 'Jobs berhasil diperbaruhi');
};

export const deleteJobs = async (req, res, next) => {
  const { id } = req.params;

  const jobs = await jobsRepositories.deleteJobs(id);

  if (!jobs) {
    return next(new NotFoundError('Jobs tidak ditemukan'));
  }

  return response(res, 200, 'Jobs berhasil dihapus');
};

// eslint-disable-next-line no-unused-vars
export const getJobs = async (req, res, next) => {
  const { title, 'company-name': companyName } = req.query;

  let jobs;

  if (title && companyName) {
    jobs = await jobsRepositories.getJobsByTitleAndByCompanyName(
      title,
      companyName,
    );
  } else if (title) {
    jobs = await jobsRepositories.getJobsByTitle(title);
  } else if (companyName) {
    jobs = await jobsRepositories.getJobsByCompanyName(companyName);
  } else {
    jobs = await jobsRepositories.getJobs();
  }

  return response(res, 200, 'Berhasil mendapatkan jobs', { jobs });
};

export const getJobsById = async (req, res, next) => {
  const { id } = req.params;
  const jobs = await jobsRepositories.getJobsById(id);

  if (!jobs) {
    return next(new NotFoundError('Jobs tidak ditemukan'));
  }

  return response(res, 200, 'Berhasil mendapatkan jobs', jobs);
};

export const getJobsByCompanyId = async (req, res, next) => {
  const { id } = req.params;

  const jobs = await jobsRepositories.getJobsByCompanyId(id);

  if (!jobs) {
    return next(new NotFoundError('Jobs tidak ditemukan'));
  }

  return response(res, 200, 'Berhasil mendapatkan jobs', { jobs });
};

export const getJobsByCategoryId = async (req, res, next) => {
  const { id } = req.params;

  const jobs = await jobsRepositories.getJobsByCategoryId(id);

  if (!jobs) {
    return next(new NotFoundError('Jobs tidak ditemukan'));
  }

  return response(res, 200, 'Berhasil mendapatkan jobs', { jobs });
};
