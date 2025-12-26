// @desc   Logs request to console
const logger = (req, res, next) => {
    console.log(`${req.method} ${req.protocol}://${req.get('host')}${req.originalUrl}`);
    next(); // Move to the next middleware or route handler
};

module.exports = logger;