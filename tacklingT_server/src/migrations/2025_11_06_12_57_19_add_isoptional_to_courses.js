/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = async function(knex) {
   await knex.schema.alterTable('courses', function (table) {
    table.boolean('isOptional').defaultTo(false);
  });
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = async function(knex) {
 await knex.schema.alterTable('courses', function (table) {
    table.dropColumn('isOptional');
  });
};