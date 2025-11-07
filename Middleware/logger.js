export const logger = (req, res, next) => {
  console.log(`API request to [${req.method}] ${req.url}`);
  next();
};
