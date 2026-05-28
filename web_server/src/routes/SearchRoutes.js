const express = require('express');
const SearchController = require('../controllers/SearchController');

const router = express.Router();

// ------------------------------------------------------------------
// Route for global search across all restaurants and products.
// Actual path handled by this route: GET /api/search/:query
// The ':query' part is a dynamic parameter containing the search term.
// ------------------------------------------------------------------
router.get('/:query', SearchController.searchGlobally);

module.exports = router;