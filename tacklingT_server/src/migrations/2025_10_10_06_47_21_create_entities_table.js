/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = async function (knex) {
  await knex.schema.createTable('entities', (table) => {
    table.bigIncrements('id').primary();
    table.string('entity_name', 100).notNullable();
    table.string('email', 255).notNullable();
    table.string('phone_number', 20);
    table.text('address');
    table.bigInteger('country_id').unsigned().references('id').inTable('countries');
    table.bigInteger('state_id').unsigned().references('id').inTable('states');
    table.bigInteger('city_id').unsigned().references('id').inTable('cities');
    table.string('logo_url', 500);
    table.boolean('is_active').defaultTo(true);
    table.timestamp('created_at').defaultTo(knex.fn.now());
    table.timestamp('updated_at').defaultTo(knex.fn.now());
    table.timestamp('deleted_at').nullable();
  });
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = async function (knex) {
  await knex.schema
    .dropTableIfExists('entities');
};