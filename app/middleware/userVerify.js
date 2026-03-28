function userVerify(req, res, next) {
  console.log('User verification running...');
  next();
}

function loggerMiddlewate(req, res, next) {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
}

module.exports = { userVerify, loggerMiddlewate };
