import { nanoid } from 'nanoid';
import { Pool } from 'pg';

class ApplicationsRepositories {
  constructor() {
    this.pool = new Pool();
  }

  async addApplications({ userId, jobId, status }) {
    const id = nanoid(16);
    const query = {
      text: 'INSERT INTO applications VALUES($1,$2,$3,$4) RETURNING id',
      values: [id, userId, jobId, status],
    };

    const result = await this.pool.query(query);

    return result.rows[0];
  }

  async updateApplicationsStatus({ id, status }) {
    const query = {
      text: 'UPDATE applications SET status=$1 WHERE id=$2 RETURNING id',
      values: [status, id],
    };

    const result = await this.pool.query(query);

    return result.rows[0];
  }

  async deleteApplication(id) {
    const query = {
      text: 'DELETE FROM applications WHERE id=$1 RETURNING id',
      values: [id],
    };

    const result = await this.pool.query(query);

    return result.rowCount > 0;
  }

  async getApplications() {
    const result = await this.pool.query('SELECT * FROM applications');

    return result.rows;
  }

  async getApplicationsById(id) {
    const query = {
      text: 'SELECT * FROM applications WHERE id=$1',
      values: [id],
    };

    const result = await this.pool.query(query);

    return result.rows[0];
  }

  async getApplicationsByUserId(userId) {
    const query = {
      text: 'SELECT * FROM applications where user_id = $1',
      values: [userId],
    };

    const result = await this.pool.query(query);

    return result.rows;
  }

  async getApplicationsByJobId(jobId) {
    const query = {
      text: 'SELECT * FROM applications WHERE job_id = $1',
      values: [jobId],
    };

    const result = await this.pool.query(query);

    return result.rows;
  }
}

export default new ApplicationsRepositories();
