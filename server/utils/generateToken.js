import jwt from 'jsonwebtoken';

/**
 * Generate JWT token
 * @param {string} id - User ID
 * @param {string} role - User role ('user' or 'admin')
 * @returns {string} JWT token
 */
const generateToken = (id, role) => {
  return jwt.sign(
    { id, role },                       // Payload
    process.env.JWT_SECRET,             // Secret key from .env
    { expiresIn: '7d' }                // Token expires in 7 days
  );
};

export default generateToken;
