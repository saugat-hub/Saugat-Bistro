import jwt from 'jsonwebtoken';

const adminAuth = async (req, res, next) => {
  try {
    const { token } = req.headers;

    if (!token) {
      return res.status(401).json({ success: false, message: 'Unauthorized user: Token missing' });
    }

    const decoded = jwt.verify(token, process.env.JWT_Token);

    
    if (decoded.email !== process.env.ADMIN_EMAIL) {
      return res.status(403).json({ success: false, message: 'Invalid admin' });
    }

    req.user = decoded; 
    next(); 
  } catch (error) {
    return res.status(401).json({ success: false, message: 'Unauthorized or invalid token' });
  }
};

export default adminAuth;
