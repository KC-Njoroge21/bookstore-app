const jwt = require('jsonwebtoken');
const JWT_SECRET_KEY = process.env.JWT_SECRET_KEY;

const verifyAdminToken = (req, res, next) => {
  const token = req.headers['authorization']?.split(' ')[1];
  console.log(token)
  if (!token) {
    return res.status(401).json({ message: 'Access denied. No token provided.' });
  }
  jwt.verify(token, JWT_SECRET_KEY, (err, user) => {
    if (err) {
      return res.status(403).json({ message: 'Invalid credentials.' });
    }
    
    req.user = user; // Attach user info to request
    next(); // Proceed to the next middleware or route handler
  });
}

module.exports = verifyAdminToken;