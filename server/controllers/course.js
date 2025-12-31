const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

// Create a new course
const createCourse = async (req, res) => {
    const { title, description, duration, price } = req.body;
    try {
        const newCourse = await prisma.course.create({
            data: {
                title,
                description,
                duration,
                price,
            },
        });
        res.status(201).json(newCourse);
    } catch (error) {
        res.status(500).json({ error: 'Failed to create course' });
    }
};

// Get all courses
const getAllCourses = async (req, res) => {
    try {
        const courses = await prisma.course.findMany();
        res.status(200).json(courses);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch courses' });
    }
};

// Get a single course by ID
const getCourseById = async (req, res) => {
    const { id } = req.params;
    try {
        const course = await prisma.course.findUnique({
            where: { id: Number(id) },
        });
        if (!course) {
            return res.status(404).json({ error: 'Course not found' });
        }
        res.status(200).json(course);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch course' });
    }
};

// Update a course
const updateCourse = async (req, res) => {
    const { id } = req.params;
    const { title, description, duration, price } = req.body;
    try {
        const updatedCourse = await prisma.course.update({
            where: { id: Number(id) },
            data: {
                title,
                description,
                duration,
                price,
            },
        });
        res.status(200).json(updatedCourse);
    } catch (error) {
        res.status(500).json({ error: 'Failed to update course' });
    }
};

// Delete a course
const deleteCourse = async (req, res) => {
    const { id } = req.params;
    try {
        await prisma.course.delete({
            where: { id: Number(id) },
        });
        res.status(204).send();
    } catch (error) {
        res.status(500).json({ error: 'Failed to delete course' });
    }
};

module.exports = {
    createCourse,
    getAllCourses,
    getCourseById,
    updateCourse,
    deleteCourse,
};