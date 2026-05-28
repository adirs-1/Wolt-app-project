const express = require('express');
const ProductController = require('../controllers/ProductController');

// The mergeParams: true option is CRITICAL here.
// It allows this child router to access the ':id' parameter defined in the parent Restaurant router.
const router = express.Router({ mergeParams: true });

// Routes for the entire menu of the specific restaurant
// Actual path will be: /api/restaurants/:id/products
router.get('/', ProductController.getMenu);
router.post('/', ProductController.createProduct);

// Routes for a specific product inside the specific restaurant
// Actual path will be: /api/restaurants/:id/products/:pId
router.get('/:pId', ProductController.getProductById);
router.patch('/:pId', ProductController.updateProduct);
router.delete('/:pId', ProductController.deleteProduct);

module.exports = router;