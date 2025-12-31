const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

// Get all courses
router.get('/', async (req, res) => {
    try {
        const courses = await prisma.course.findMany();
        res.json(courses);
    } catch (error) {
        res.status(500).json({ error: 'An error occurred while fetching courses.' });
    }
});

// Get a single course by ID
router.get('/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const course = await prisma.course.findUnique({
            where: { id: Number(id) },
        });
        if (course) {
            res.json(course);
        } else {
            res.status(404).json({ error: 'Course not found.' });
        }
    } catch (error) {
        res.status(500).json({ error: 'An error occurred while fetching the course.' });
    }
});

// Create a new course
router.post('/', async (req, res) => {
    const { title, description } = req.body;
    try {
        const newCourse = await prisma.course.create({
            data: {
                title,
                description,
            },
        });
        res.status(201).json(newCourse);
    } catch (error) {
        res.status(500).json({ error: 'An error occurred while creating the course.' });
    }
});

// Update a course
router.put('/:id', async (req, res) => {
    const { id } = req.params;
    const { title, description } = req.body;
    try {
        const updatedCourse = await prisma.course.update({
            where: { id: Number(id) },
            data: {
                title,
                description,
            },
        });
        res.json(updatedCourse);
    } catch (error) {
        res.status(500).json({ error: 'An error occurred while updating the course.' });
    }
});

// Delete a course
router.delete('/:id', async (req, res) => {
    const { id } = req.params;
    try {
        await prisma.course.delete({
            where: { id: Number(id) },
        });
        res.status(204).send();
    } catch (error) {
        res.status(500).json({ error: 'An error occurred while deleting the course.' });
    }
});

module.exports = router;