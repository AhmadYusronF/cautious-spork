import { Pool } from 'pg';

class AuthenticationsRepositories {
  constructor() {
    this.pool = new Pool();
  }

  async addRefreshToken(token) {
    const query = {
      text: 'INSERT INTO authentications VALUES($1)',
      values: [token],
    };

    await this.pool.query(query);
  }

  async verifyRefreshToken(refreshToken) {
    const query = {
      text: 'SELECT * FROM authentications WHERE token=$1',
      values: [refreshToken],
    };

    const result = await this.pool.query(query);

    return result.rowCount > 0;
  }

  async deleteRefreshToken(refreshToken) {
    const query = {
      text: 'DELETE FROM authentications WHERE token=$1',
      values: [refreshToken],
    };

    const result = await this.pool.query(query);

    return result.rows[0];
  }
}

export default new AuthenticationsRepositories();
