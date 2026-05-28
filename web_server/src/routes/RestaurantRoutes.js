const express = require('express');
const RestaurantController = require('../controllers/RestaurantController');

// 1. Import ProductRoutes
const ProductRoutes = require('./ProductRoutes');

const router = express.Router();

// 2. Mount the Product router as a nested route under a specific restaurant ID
router.use('/:id/products', ProductRoutes);

// Routes for the root collection (Actual path will be: /api/restaurants)
router.get('/', RestaurantController.getAllRestaurants);
router.post('/', RestaurantController.createRestaurant);

// Routes for specific items (Actual path will be: /api/restaurants/:id)
router.get('/:id', RestaurantController.getRestaurantById);
router.patch('/:id', RestaurantController.updateRestaurant);
router.delete('/:id', RestaurantController.deleteRestaurant);

module.exports = router;