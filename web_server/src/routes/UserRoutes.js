const express = require('express');
const UserController = require('../controllers/UserController');

// Create a new router object (from express libbrary)
const router = express.Router();

// Each post request in the path /api/users activates this function
router.post('/', UserController.registerUser);
// Each get request in the path /api/users/:id activates this function
router.get('/:id', UserController.getUserById);
// handle the PATCH request for updating a user
router.patch('/:id', UserController.updateUser);

module.exports = router;