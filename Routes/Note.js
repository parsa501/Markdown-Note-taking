
/**
 * @swagger
 * tags:
 *   name: Notes
 *   description: Note management endpoints
 */

/**
 * @swagger
 * /api/note:
 *   get:
 *     summary: Get all notes
 *     description: Retrieve all notes for the logged-in user (admin can see all notes).
 *     tags: [Notes]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of notes
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Note'
 *
 *   post:
 *     summary: Create a new note
 *     description: Create a new note for the logged-in user.
 *     tags: [Notes]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *               - content
 *             properties:
 *               title:
 *                 type: string
 *                 example: My first note
 *               content:
 *                 type: string
 *                 example: This is **markdown** content
 *     responses:
 *       201:
 *         description: Note created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Note'
 */

/**
 * @swagger
 * /api/note/{id}:
 *   get:
 *     summary: Get a single note
 *     description: Retrieve a specific note by ID. Users can only access their own notes.
 *     tags: [Notes]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Note ID
 *     responses:
 *       200:
 *         description: Note retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Note'
 *       404:
 *         description: Note not found
 *
 *   post:
 *     summary: Update a note
 *     description: Update a specific note by ID. Users can only update their own notes.
 *     tags: [Notes]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Note ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *                 example: Updated note title
 *               content:
 *                 type: string
 *                 example: Updated **markdown** content
 *     responses:
 *       200:
 *         description: Note updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Note'
 *
 *   delete:
 *     summary: Delete a note
 *     description: Delete a specific note by ID. Users can only delete their own notes.
 *     tags: [Notes]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Note ID
 *     responses:
 *       200:
 *         description: Note deleted successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: Note deleted successfully
 */

import express from "express";
import { create, getAll, getOne, remove, update } from "../Controllers/NoteCn.js";
import { noteValidation } from "../Middleware/validators/noteValidator.js";
import handleValidation from "../Middleware/handleValidation.js";
const noteRouter = express.Router();
noteRouter.route("/").post(noteValidation,handleValidation,create).get(getAll);
noteRouter.route("/:id").get(getOne).post(noteValidation,handleValidation,update).delete(remove);
export default noteRouter;
