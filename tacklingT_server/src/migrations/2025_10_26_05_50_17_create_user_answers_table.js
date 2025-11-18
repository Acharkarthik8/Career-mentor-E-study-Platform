/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = async function(knex) {
  await knex.schema.createTable('user_answers', (table) => {
    table.bigIncrements('id').primary();

    table.bigInteger('user_id').unsigned().notNullable();
    table
      .bigInteger('question_id')
      .unsigned()
      .notNullable()
      .references('id')
      .inTable('questions')
      .onDelete('CASCADE');

    table.text('answer_text');
    table.json('answer_json');
    table.json('selected_options');
    table.integer('version').defaultTo(1);

    table.timestamp('created_at').defaultTo(knex.fn.now());
    table
      .timestamp('updated_at')
      .defaultTo(knex.fn.now());

    // Indexes
    table.index(['user_id', 'question_id'], 'idx_user_question');
    table.index('user_id', 'idx_user');

    // Unique key for version control
    table.unique(['user_id', 'question_id', 'version'], 'unique_user_question_version');
  });
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = async function(knex) {
  await knex.schema.dropTableIfExists('user_answers');
};