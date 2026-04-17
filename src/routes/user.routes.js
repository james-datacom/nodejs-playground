const express = require('express');
const router = express.Router();
const userController = require('../controller/user.controller');

/**
 * @swagger
 * /api/users:
 *   get:
 *     summary: Get all users
 *     responses:
 *       200:
 *         description: Success
 */
router.get('/users', userController.getUser);

module.exports = router;