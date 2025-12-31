const express = require('express');
const { createAdmin, getAdmins, updateAdmin, deleteAdmin } = require('../controllers/admin');

const router = express.Router();

// Route to create a new admin
router.post('/', createAdmin);

// Route to get all admins
router.get('/', getAdmins);

// Route to update an admin by ID
router.put('/:id', updateAdmin);

// Route to delete an admin by ID
router.delete('/:id', deleteAdmin);

module.exports = router;