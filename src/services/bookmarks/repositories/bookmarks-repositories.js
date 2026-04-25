import { Pool } from 'pg';
import { nanoid } from 'nanoid';

class BookmarksRepositories {
  constructor() {
    this.pool = new Pool();
  }

  async addBookmark({ jobId, userId }) {
    const id = nanoid(16);
    const query = {
      text: 'INSERT INTO bookmarks VALUES($1,$2,$3) RETURNING id',
      values: [id, jobId, userId],
    };

    const result = await this.pool.query(query);

    return result.rows[0];
  }

  async deleteBookmark(id) {
    const query = {
      text: 'DELETE FROM bookmarks WHERE user_id =$1 RETURNING id',
      values: [id],
    };

    const result = await this.pool.query(query);

    return result.rowCount > 0;
  }

  async getBookmarks() {
    const result = await this.pool.query('SELECT * FROM bookmarks');

    return result.rows;
  }

  async getBookmarksById(id) {
    const query = {
      text: 'SELECT * FROM bookmarks WHERE id=$1',
      values: [id],
    };

    const result = await this.pool.query(query);

    return result.rows[0];
  }
}

export default new BookmarksRepositories();
