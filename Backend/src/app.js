const express = require('express');
const cors = require('core');
const morgan = require('morgan');
const pool = require('./config/db');
const errorHandler = require('./middleware/errorHandler');
const ApiError = require('./utils/ApiError');
const { sendSuccess } = require('./utils/response');

const app  = express();

app.use (cors());
app.use(morgan('dev'));
app.use(express.json());

app.get('/api/v1/health', async(req, res) =>{
    const[rows] = await pool.query('SELECT 1 AS ok, @@version AS mysql_version, @@session.time_zone AS time_zone');
    sendSuccess(res, rows[0], 'API and database are running');
});

app.use((req, res, next) => {
    next(new ApiError(404, 'NOT_FOUND', 'Route not found'));

});

app.use(errorHandler);

module.exports = app;



