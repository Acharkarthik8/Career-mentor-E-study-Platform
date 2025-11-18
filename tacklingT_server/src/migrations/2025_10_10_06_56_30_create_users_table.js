/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = async function(knex) {
    await knex.schema.createTable('users', (table) => {
    table.bigIncrements('id').primary();
    table.bigInteger('role_id').unsigned().references('id').inTable('roles');
    table.string('user_name', 100);
    table.string('email', 255).notNullable().unique();
    table.string('password', 255).notNullable();
    table.string('phone_number',20);
    table.bigInteger('language_id').unsigned().references('id').inTable('languages');
    table.boolean('is_active').defaultTo(false);
    table.timestamp('created_at').defaultTo(knex.fn.now());
    table.timestamp('updated_at').defaultTo(knex.fn.now());
    table.timestamp('deleted_at').nullable();
  });
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = async function(knex) {
   await knex.schema
   .dropTableIfExists('users');
};