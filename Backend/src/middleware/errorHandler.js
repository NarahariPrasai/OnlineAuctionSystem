module.exports = (err, req, res, next) => {
    const statusCode = err.statusCode || 500;
    if(statusCode === 500) console.error(err);
    res.status(statusCode).json({
        success: false,
        message: statusCode === 500 ? 'Internal server error' : err.message,
        error: { code: err.code || 'SERVER_ERROR', details: err.details || null },
    });
};