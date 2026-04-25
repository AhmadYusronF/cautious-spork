import InvariantError from '../../../exceptions/invariant-error.js';
import NotFoundError from '../../../exceptions/not-found-error.js';
import response from '../../../utils/response.js';
import applicationsRepositories from '../repositories/applications-repositories.js';

export const addApplications = async (req, res, next) => {
  const { user_id: userId, job_id: jobId, status } = req.validated;

  const applications = await applicationsRepositories.addApplications({
    userId,
    jobId,
    status,
  });

  if (!applications) {
    return next(new InvariantError('Application gagal ditambahkan'));
  }

  return response(res, 201, 'Application berhasil ditambahkan', applications);
};

export const editApplications = async (req, res, next) => {
  const { id } = req.params;
  const { status } = req.validated;

  const applications = await applicationsRepositories.updateApplicationsStatus({
    id,
    status,
  });

  if (!applications) {
    return next(new NotFoundError('Application tidak ditemukan'));
  }

  return response(res, 200, 'Application berhasil diperbaruhi');
};

export const deleteApplication = async (req, res, next) => {
  const { id } = req.params;

  const applications = await applicationsRepositories.deleteApplication(id);

  if (!applications) {
    return next(new NotFoundError('Application tidak ditemukan'));
  }

  return response(res, 200, 'Application berhasil  dihapus');
};

// eslint-disable-next-line no-unused-vars
export const getApplications = async (req, res, next) => {
  const applications = await applicationsRepositories.getApplications();

  return response(res, 200, 'Berhasil mendapatkan semua applications', {
    applications,
  });
};

export const getApplicationsById = async (req, res, next) => {
  const { id } = req.params;

  const applications = await applicationsRepositories.getApplicationsById(id);

  if (!applications) {
    return next(new NotFoundError('Application tidak ditemukan'));
  }

  return response(res, 200, 'Berhasil mendapatkan applications', applications);
};

// eslint-disable-next-line no-unused-vars
export const getApplicationsByUserId = async (req, res, next) => {
  const { userId } = req.params;

  const applications =
    await applicationsRepositories.getApplicationsByUserId(userId);

  return response(res, 200, 'Berhasil mendapatkan applications', {
    applications,
  });
};

// eslint-disable-next-line no-unused-vars
export const getApplicationsByJobId = async (req, res, next) => {
  const { jobId } = req.params;
  const applications =
    await applicationsRepositories.getApplicationsByJobId(jobId);

  return response(res, 200, 'Berhasil mendapatkan applications', {
    applications,
  });
};
