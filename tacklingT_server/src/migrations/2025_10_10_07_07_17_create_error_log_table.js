/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = async function(knex) {
  await knex.schema.createTable('http_error_logs', (table) => {
    table.bigIncrements('hel_rid').primary();
    table.text('error_description');
    table.timestamp('created_datetime').defaultTo(knex.fn.now());
    table.text('request_context');
  });
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down =async function(knex) {
  await knex.schema
  .dropTableIfExists('http_error_logs');
};