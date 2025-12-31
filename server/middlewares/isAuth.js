const jwt = require('jsonwebtoken');
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

const isAuth = async (req, res, next) => {
    const token = req.headers.authorization?.split(' ')[1];

    if (!token) {
        return res.status(401).json({ message: 'Authentication failed!' });
    }

    try {
        const decodedToken = jwt.verify(token, process.env.JWT_SECRET);
        req.userId = decodedToken.userId;

        // Optionally, you can fetch the user from the database to ensure they exist
        const user = await prisma.user.findUnique({
            where: { id: req.userId },
        });

        if (!user) {
            return res.status(401).json({ message: 'Authentication failed!' });
        }

        next();
    } catch (error) {
        return res.status(401).json({ message: 'Authentication failed!' });
    }
};

module.exports = isAuth;