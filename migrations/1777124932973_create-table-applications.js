/* eslint-disable camelcase */
/**
 * @type {import('node-pg-migrate').ColumnDefinitions | undefined}
 */
export const shorthands = undefined;

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const up = (pgm) => {
  pgm.createTable('applications', {
    id: {
      primaryKey: true,
      type: 'varchar(50)',
    },
    user_id: {
      type: 'varchar(50)',
      references: 'users',
      notNull: true,
    },
    job_id: {
      type: 'varchar(50)',
      references: 'jobs',
      notNull: true,
    },
    status: {
      type: 'varchar(50)',
      notNull: true,
    },
  });
};

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const down = (pgm) => {
  pgm.dropTable('applications');
};
