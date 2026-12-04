export const logger = (req, res, next) => {
    console.log(`${req.url} -------- ${req.method} ------- ${new Date()}`);
    next();
};
export const firstMiddleware = (req, res, next) => {
    console.log("First middleware executed");
    next();
};
export const secondMiddleware = (req, res, next) => {
    console.log("Second middleware executed");
    next();
};
//# sourceMappingURL=index.js.map