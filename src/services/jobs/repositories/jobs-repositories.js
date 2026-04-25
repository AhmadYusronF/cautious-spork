import { Pool } from 'pg';
import { nanoid } from 'nanoid';

class JobsRepositories {
  constructor() {
    this.pool = new Pool();
  }

  async addJobs({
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
  }) {
    const id = nanoid(16);
    const createdAt = new Date().toISOString();
    const updatedAt = createdAt;

    const query = {
      text: 'INSERT INTO jobs VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15) RETURNING id',
      values: [
        id,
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
        createdAt,
        updatedAt,
      ],
    };

    const result = await this.pool.query(query);

    return result.rows[0];
  }

  async editJobs({ id, title, description, salaryMax }) {
    const updatedAt = new Date().toISOString();

    const query = {
      text: 'UPDATE jobs SET title=$1,description=$2,salary_max=$3,updated_at=$4 WHERE id=$5 RETURNING id',
      values: [title, description, salaryMax, updatedAt, id],
    };

    const result = this.pool.query(query);

    return (await result).rows[0];
  }

  async deleteJobs(id) {
    const query = {
      text: 'DELETE FROM jobs WHERE id=$1 RETURNING id',
      values: [id],
    };

    const result = await this.pool.query(query);

    return result.rowCount > 0;
  }

  async getJobs() {
    const result = await this.pool.query('SELECT * FROM jobs');

    return result.rows;
  }

  async getJobsById(id) {
    const query = {
      text: 'SELECT * FROM jobs WHERE id=$1',
      values: [id],
    };

    const result = await this.pool.query(query);

    return result.rows[0];
  }

  async getJobsByTitle(title) {
    const query = {
      text: 'SELECT * FROM jobs WHERE title ILIKE $1',
      values: [`%${title}%`],
    };

    const result = await this.pool.query(query);

    return result.rows;
  }

  async getJobsByCompanyName(companyName) {
    const query = {
      text: 'SELECT jobs.id,jobs.title,companies.name AS company_name FROM jobs JOIN companies ON jobs.company_id = companies.id WHERE companies.name ILIKE $1',
      values: [`%${companyName}%`],
    };

    const result = await this.pool.query(query);

    return result.rows;
  }

  async getJobsByTitleAndByCompanyName({ title, companyName }) {
    const query = {
      text: 'SELECT jobs.id,jobs.title,companies.name AS company_name FROM jobs JOIN companies ON jobs.company_id = companies.id WHERE companies.name ILIKE $1 AND jobs.title ILIKE $2',
      values: [`%${companyName}%`, `%${title}%`],
    };

    const result = await this.pool.query(query);

    return result.rows;
  }

  async getJobsByCompanyId(companyId) {
    const query = {
      text: 'SELECT * FROM jobs where company_id = $1',
      values: [companyId],
    };

    const result = await this.pool.query(query);

    return result.rows;
  }

  async getJobsByCategoryId(categoryId) {
    const query = {
      text: 'SELECT* FROM jobs WHERE category_id =$1',
      values: [categoryId],
    };

    const result = await this.pool.query(query);

    return result.rows;
  }
}

export default new JobsRepositories();
