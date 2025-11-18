/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = async function(knex) {
  await knex.schema.createTable('questions', (table) => {
    table.bigIncrements('id').primary();
    table
      .bigInteger('chapter_id')
      .unsigned()
      .notNullable()
      .references('id')
      .inTable('chapters')
      .onDelete('CASCADE');

    table
      .enu('question_type', ['textarea', 'radio', 'checkbox', 'table_input'])
      .notNullable();

    table.string('title', 500).notNullable();
    table.text('description');
    table.integer('order_number').notNullable();
    table.boolean('is_required').defaultTo(false);
    table.json('config');

    table
      .timestamp('created_at')
      .defaultTo(knex.fn.now());
    table
      .timestamp('updated_at')
      .defaultTo(knex.fn.now());
      table.timestamp('deleted_at').nullable();
    // Indexes
    table.index('chapter_id', 'idx_chapter');
    table.index('order_number', 'idx_order');
    table.index('question_type', 'idx_type');
  });
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = async function(knex) {
  await knex.schema.dropTableIfExists('questions');
};