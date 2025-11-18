const environment = process.env.NODE_ENV || 'development';
console.log(environment);

const config = require('../../knexfile')[environment];
const Knex = require('knex');
module.exports = Knex(config);