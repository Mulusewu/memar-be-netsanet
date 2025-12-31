const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

// Get all admins
const getAllAdmins = async (req, res) => {
    try {
        const admins = await prisma.user.findMany({
            where: {
                role: 'admin'
            }
        });
        res.json(admins);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch admins' });
    }
};

// Create a new admin
const createAdmin = async (req, res) => {
    const { name, email, password } = req.body;
    try {
        const newAdmin = await prisma.user.create({
            data: {
                name,
                email,
                password,
                role: 'admin'
            }
        });
        res.status(201).json(newAdmin);
    } catch (error) {
        res.status(500).json({ error: 'Failed to create admin' });
    }
};

// Update an admin
const updateAdmin = async (req, res) => {
    const { id } = req.params;
    const { name, email } = req.body;
    try {
        const updatedAdmin = await prisma.user.update({
            where: { id: Number(id) },
            data: { name, email }
        });
        res.json(updatedAdmin);
    } catch (error) {
        res.status(500).json({ error: 'Failed to update admin' });
    }
};

// Delete an admin
const deleteAdmin = async (req, res) => {
    const { id } = req.params;
    try {
        await prisma.user.delete({
            where: { id: Number(id) }
        });
        res.status(204).send();
    } catch (error) {
        res.status(500).json({ error: 'Failed to delete admin' });
    }
};

module.exports = {
    getAllAdmins,
    createAdmin,
    updateAdmin,
    deleteAdmin
};