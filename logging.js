
module.exports = (req, res, next) => {
    console.log(
        `[LOG] ${req.method} ${req.originalUrl} - ${new Date().toLocaleString()}`
    );

    next();
};
