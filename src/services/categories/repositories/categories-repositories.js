import { Pool } from 'pg';
import { nanoid } from 'nanoid';

class CategoriesRepositories {
  constructor() {
    this.pool = new Pool();
  }

  async addCategories(name) {
    const id = nanoid(16);

    const query = {
      text: 'INSERT INTO categories VALUES($1,$2) RETURNING id,name',
      values: [id, name],
    };

    const result = await this.pool.query(query);

    return result.rows[0];
  }

  async editCategories({ id, name }) {
    const query = {
      text: 'UPDATE categories SET name=$1 WHERE id=$2 RETURNING id',
      values: [name, id],
    };

    const result = await this.pool.query(query);

    return result.rows[0];
  }

  async deleteCategories(id) {
    const query = {
      text: 'DELETE FROM categories WHERE id=$1 RETURNING id',
      values: [id],
    };

    const result = await this.pool.query(query);

    return result.rows[0];
  }

  async getCategories() {
    const result = await this.pool.query('SELECT * FROM categories');
    return result.rows;
  }

  async getCategoriesById(id) {
    const query = {
      text: 'SELECT * FROM categories WHERE id=$1',
      values: [id],
    };

    const result = await this.pool.query(query);

    return result.rows[0];
  }
}

export default new CategoriesRepositories();
