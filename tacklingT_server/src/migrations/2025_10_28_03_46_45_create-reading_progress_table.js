/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = async function (knex) {
  await knex.schema.createTable('reading_progress', (table) => {
    table.bigIncrements('id').primary();

    table.bigInteger('user_id').unsigned().notNullable();
    table.bigInteger('course_id').unsigned().notNullable();
    table.bigInteger('chapter_id').unsigned().nullable();

    table.timestamp('last_read_at').defaultTo(knex.fn.now());
    // table.string('progress_position', 255);
    table.boolean('is_completed').defaultTo(false);

    // Foreign Keys
    table
      .foreign('user_id')
      .references('id')
      .inTable('users')
      .onDelete('CASCADE');

    table
      .foreign('course_id')
      .references('id')
      .inTable('courses')
      .onDelete('CASCADE');

    table
      .foreign('chapter_id')
      .references('id')
      .inTable('chapters')
      .onDelete('SET NULL');

    // Indexes
    table.index('user_id', 'idx_user');
    table.index('course_id', 'idx_course');
    table.index('chapter_id', 'idx_chapter');
  });
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = async function (knex) {
  await knex.schema.dropTableIfExists('reading_progress');
};