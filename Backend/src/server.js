require('dotenv').config();
const app = require('./app');
const pool = require('./config/db');

const PORT = process.env.PORT || 5000;

pool.query('SELECT 1').then(() => {
    console.log('MySQL connected');
    app.listen(PORT, ()=> console.log(`Server running on port ${PORT}`))
    .catch((err) => {
      console.error('MySQL connection failed:', err.message);
      process.exit(1);
    })
});