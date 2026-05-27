const express = require('express');
const TokenController = require('../controllers/TokenController');

const router = express.Router();

// Each post request in the path /api/tokens activates this function
router.post('/', TokenController.login);

module.exports = router;