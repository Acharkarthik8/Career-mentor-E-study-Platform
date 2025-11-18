/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function(knex) {
    return knex.schema.table('courses', function (table) {
    table.bigInteger('parent_course_id').unsigned().nullable()
      .references('id').inTable('courses')
      .onDelete('CASCADE');
  });
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function(knex) {
   return knex.schema.table('courses', function (table) {
    table.dropColumn('parent_course_id');
  });
};