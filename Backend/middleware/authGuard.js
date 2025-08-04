import jwt from 'jsonwebtoken';

const authenticateToken = (req, res, next) => {
    const token = req.headers['authorization'];
    if (!token) return res.status(403).json({ success: false, message: 'No token provided' });

    try {
        const user = jwt.verify(token, process.env.JWT_Token);
        req.user = user;
        next();
    } catch (err) {
        console.error('Token verification error:', err);
        return res.status(403).json({ success: false, message: 'Invalid or expired token' });
    }
};

export default authenticateToken;
