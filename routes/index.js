import express from 'express';
import db from '../database.js';

const router = express.Router();

/**
 * @openapi
 * components:
 *   schemas:
 *     Price:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *           example: 1
 *         date:
 *           type: string
 *           format: date
 *           example: "2026-05-12"
 *         name:
 *           type: string
 *           example: "舒潔抽取式衛生紙 (110抽x8包)"
 *         price:
 *           type: number
 *           example: 215
 */

/**
 * @openapi
 * /api/prices:
 *   get:
 *     tags:
 *       - prices
 *     summary: Get all price records
 *     responses:
 *       200:
 *         description: Successful response with a list of prices
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Price'
 *       500:
 *         description: Server error
 */
router.get('/api/prices', (req, res) => {
    const sql = 'SELECT * FROM prices ORDER BY date DESC';
    db.all(sql, [], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(rows);
    });
});

/**
 * @openapi
 * /api/prices:
 *   post:
 *     tags:
 *       - prices
 *     summary: Create a new price record
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - date
 *               - name
 *               - price
 *             properties:
 *               date:
 *                 type: string
 *                 format: date
 *                 example: "2026-05-12"
 *               name:
 *                 type: string
 *                 example: "舒潔抽取式衛生紙 (110抽x8包)"
 *               price:
 *                 type: number
 *                 example: 215
 *     responses:
 *       200:
 *         description: Record created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: integer
 *                 message:
 *                   type: string
 *       400:
 *         description: Invalid request body
 *       500:
 *         description: Server error
 */
router.post('/api/prices', (req, res) => {
    const { date, name, price } = req.body;

    if (!date || !name || price === undefined) {
        return res.status(400).json({ error: 'Please provide date, name, and price' });
    }

    const sql = 'INSERT INTO prices (date, name, price) VALUES (?, ?, ?)';
    db.run(sql, [date, name, price], function (err) {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ id: this.lastID, message: 'Created successfully' });
    });
});

export default router;