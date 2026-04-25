import { Pool } from 'pg';

class ProfileRepositories {
  constructor() {
    this.pool = new Pool();
  }

  async getProfile(id) {
    const query = {
      text: 'SELECT * FROM users WHERE id =$1',
      values: [id],
    };

    const result = await this.pool.query(query);

    return result.rows[0];
  }

  async getProfileApplications(id) {
    const query = {
      text: 'SELECT * FROM applications WHERE user_id=$1',
      values: [id],
    };

    const result = await this.pool.query(query);

    return result.rows;
  }

  async getProfileBookmarks(id) {
    const query = {
      text: 'SELECT * FROM bookmarks WHERE user_id=$1',
      values: [id],
    };

    const result = await this.pool.query(query);

    return result.rows;
  }
}

export default new ProfileRepositories();
