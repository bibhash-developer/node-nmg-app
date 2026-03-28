import jwt from 'jsonwebtoken';

// Should ideally be stored in memory, Redis, or a DB
let blacklistedTokens = [];

export const verifyToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];

  if (!authHeader) {
    return res.status(401).json({
      message: 'Access denied. No token provided.',
      data: []
    });
  }

  const token = authHeader.split(' ')[1];

  // ✅ Check if token is blacklisted
  if (blacklistedTokens.includes(token)) {
    return res.status(403).json({
      message: 'Token is blacklisted. Please log in again.',
      data: []
    });
  }

  try {
    const decoded = jwt.verify(token, 'your_jwt_secret_key');
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(403).json({
      message: 'Invalid or expired token.',
      data: error.message
    });
  }
};

// ✅ Correctly export the blacklist array
export { blacklistedTokens };
