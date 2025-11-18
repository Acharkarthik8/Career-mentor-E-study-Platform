const app = require('./src/app');
require('dotenv').config();
const knex = require('./src/database/knex');

(async () => {
  try {
    await knex.migrate.latest();
    console.log('✅ Database migrations up to date');
    require('./src/app');
  } catch (err) {
    console.error('❌ Migration failed:', err);
    process.exit(1);
  }
})();

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});


// require('dotenv').config();
// const express = require('express');
// const app = express();
// const port = process.env.PORT || 5000;


// app.use(express.json());


// Basic route index
// app.get('/', (req, res) => {
// res.json({ message: 'LMS API running' });
// });


// // Mount routes (create routes/index.js to expand)
// const routes = require('./routes');
// app.use('/api', routes);


// app.listen(port, () => {
// console.log(`Server listening on port ${port}`);
// });