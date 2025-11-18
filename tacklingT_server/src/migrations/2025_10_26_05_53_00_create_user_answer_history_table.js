/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = async function(knex) {
    await knex.schema.createTable('user_answer_history', (table) => {
    table.bigIncrements('id').primary();

    table
      .bigInteger('answer_id')
      .unsigned()
      .notNullable()
      .references('id')
      .inTable('user_answers')
      .onDelete('CASCADE');

    table.bigInteger('user_id').unsigned().notNullable();
    table.bigInteger('question_id').unsigned().notNullable();

    table.text('answer_text');
    table.json('answer_json');
    table.json('selected_options');
    table.integer('version').notNullable();

    table.timestamp('created_at').defaultTo(knex.fn.now());

    // Indexes
    table.index('answer_id', 'idx_answer');
  });
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = async function(knex) {
 await knex.schema.dropTableIfExists('user_answer_history');
};