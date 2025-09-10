import jwt from 'jsonwebtoken';
const SECRET = process.env.JWT_SECRET || 'supersecret';

export function signToken(user) {
  return jwt.sign({ id: user._id, username: user.username, isAdmin: user.isAdmin }, SECRET, { expiresIn: '7d' });
}

export function verifyToken(token) {
  try {
    return jwt.verify(token, SECRET);
  } catch {
    return null;
  }
}
