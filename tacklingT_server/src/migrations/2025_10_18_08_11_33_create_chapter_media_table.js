/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = async function (knex) {
  await knex.schema.createTable('chapter_media', (table) => {
    table.bigIncrements('id'); // Primary key

    // Nullable initially; you can update later once course/chapter exist
    table.bigInteger('course_id').unsigned().nullable();
    table.bigInteger('chapter_id').unsigned().nullable();
    table.bigInteger('media_id').unsigned().notNullable();

    // Optional composite uniqueness constraint (instead of composite PK)
    // because you already have an 'id' PK
    table.unique(['chapter_id', 'media_id']);

    // Foreign key constraints
    table
      .foreign('course_id')
      .references('id')
      .inTable('courses')
      .onDelete('SET NULL'); // keep record if course is deleted, but nullify

    table
      .foreign('chapter_id')
      .references('id')
      .inTable('chapters')
      .onDelete('SET NULL'); // same logic as above

    table
      .foreign('media_id')
      .references('id')
      .inTable('media')
      .onDelete('CASCADE'); // remove media mapping when media is deleted
  });
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = async function (knex) {
  await knex.schema.dropTableIfExists('chapter_media');
};
