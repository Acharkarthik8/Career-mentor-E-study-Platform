/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = async function(knex) {
   await knex.schema.createTable('question_options', (table) => {
    table.bigIncrements('id').primary();

    table
      .bigInteger('question_id')
      .unsigned()
      .notNullable()
      .references('id')
      .inTable('questions')
      .onDelete('CASCADE');

    table.string('option_text', 500).notNullable();
    table.string('option_value', 100).notNullable();
    table.integer('order_number').notNullable();
    table.boolean('is_other_option').defaultTo(false);

    // Indexes
    table.index('question_id', 'idx_question');
    table.index('order_number', 'idx_order');
  });
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = async function(knex) {
 await knex.schema.dropTableIfExists('question_options');
};