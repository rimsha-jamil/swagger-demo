import express from "express";
const router = express.Router();

// ------------------- In-Memory Storage -------------------
const users = [
  { id: 1, name: "Rimsha", email: "rimsha@gmail.com" },
  { id: 2, name: "Anna", email: "anna@gmail.com" },
];

// ------------------- Swagger Docs -------------------
/**
 * @swagger
 * components:
 *   schemas:
 *     User:
 *       type: object
 *       required:
 *         - name
 *         - email
 *       properties:
 *         id:
 *           type: string
 *           description: Auto-generated ID
 *         name:
 *           type: string
 *           description: User's name
 *         email:
 *           type: string
 *           description: User's email
 *       example:
 *         id: 1
 *         name: Rimsha Jamil
 *         email: rimsha@example.com
 */

/**
 * @swagger
 * /api/users:
 *   get:
 *     summary: Get all users
 *     tags: [Users]
 *     responses:
 *       200:
 *         description: Successfully fetched users
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/User'
 */
router.get("/", (req, res) => {
  res.status(200).json(users);
});

/**
 * @swagger
 * /api/users:
 *   post:
 *     summary: Create a new user
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/User'
 *     responses:
 *       201:
 *         description: User created successfully
 */
router.post("/", (req, res) => {
  const newUser = { id: users.length + 1, ...req.body }; 
  users.push(newUser); 
  res.status(201).json({ message: "User created!", user: newUser });
});

export default router;
