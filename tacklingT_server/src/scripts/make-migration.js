#!/usr/bin/env node
const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const args = process.argv.slice(2);
if (args.length === 0) {
  console.error('❌ Please provide a migration name.');
  process.exit(1);
}

const migrationName = args.join('_');

// Generate timestamp format: YYYY_MM_DD_HH_mm_ss
const now = new Date();
const formatted = now
  .toISOString()
  .replace(/T/, '_')
  .replace(/:/g, '_')
  .replace(/\..+/, '')
  .replace(/-/g, '_');

const migrationFileName = `${formatted}_${migrationName}.js`;
const migrationsDir = path.join(__dirname, '../migrations');
if (!fs.existsSync(migrationsDir)) fs.mkdirSync(migrationsDir, { recursive: true });

const filePath = path.join(migrationsDir, migrationFileName);

// Migration template
const content = `
/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function(knex) {
  // TODO: Write your migration logic here
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function(knex) {
  // TODO: Write your rollback logic here
};
`;

fs.writeFileSync(filePath, content.trim());
console.log('✅ Created migration:', filePath);
