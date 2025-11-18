/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = async function(knex) {
  await knex.schema.createTable('chapters', (table) => {
    table.bigIncrements('id').primary();
    table
      .bigInteger('course_id')
      .unsigned()
      .notNullable()
      .references('id')
      .inTable('courses')
      .onDelete('CASCADE');
    table.string('title', 255);
    table.text('description');
    table.bigInteger('position').notNullable();
    table.enu('type', ['quill', 'video', 'image']).defaultTo('quill');
    table.text('content', 'longtext');
    table.timestamp('created_at').defaultTo(knex.fn.now());
    table
      .timestamp('updated_at')
      .defaultTo(knex.fn.now());
    table.timestamp('deleted_at').nullable();
  });
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = async function(knex) {
  await knex.schema.dropTableIfExists('chapters');
};