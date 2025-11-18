/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = async function(knex) {
   await knex.schema.createTable('courses', (table) => {
    table.bigIncrements('id').primary();
    table.string('title', 255).notNullable();
    table.text('description');
    table
      .bigInteger('language_id')
      .unsigned()
      .notNullable()
      .references('id')
      .inTable('languages')
      .onDelete('CASCADE');
    table
      .bigInteger('author_id')
      .unsigned()
      .references('id')
      .inTable('users')
      .onDelete('SET NULL');
    table.string('thumbnail_url', 500);
    table.timestamp('created_at').defaultTo(knex.fn.now());
    table
      .timestamp('updated_at')
      .defaultTo(knex.fn.now());
    table.boolean('is_published').defaultTo(true);
    table.timestamp('deleted_at').nullable();
  });
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = async function(knex) {
  await knex.schema.dropTableIfExists('courses');
};