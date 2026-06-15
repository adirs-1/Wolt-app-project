// const express = require('express');
// const RestaurantController = require('../controllers/RestaurantController');

// // 1. Import ProductRoutes
// const ProductRoutes = require('./ProductRoutes');

// const router = express.Router();

// // 2. Mount the Product router as a nested route under a specific restaurant ID
// router.use('/:id/products', ProductRoutes);

// // Routes for the root collection (Actual path will be: /api/restaurants)
// router.get('/', RestaurantController.getAllRestaurants);
// router.post('/', RestaurantController.createRestaurant);

// // Routes for specific items (Actual path will be: /api/restaurants/:id)
// router.get('/:id', RestaurantController.getRestaurantById);
// router.patch('/:id', RestaurantController.updateRestaurant);
// router.delete('/:id', RestaurantController.deleteRestaurant);

// module.exports = router;

const express = require('express');
const RestaurantController = require('../controllers/RestaurantController');

// 1. Import ProductRoutes
const ProductRoutes = require('./ProductRoutes');

// Import the AuthMiddleware to protect specific routes
const AuthMiddleware = require('../middlewares/AuthMiddleware');

const router = express.Router();

// 2. Mount the Product router as a nested route under a specific restaurant ID
router.use('/:id/products', ProductRoutes);

// Routes for the root collection (Actual path will be: /api/restaurants)
// GET is public, everyone can see restaurants
router.get('/', RestaurantController.getAllRestaurants);

// POST is protected: Only logged-in users (owners) can create restaurants
router.post('/', AuthMiddleware.requireAuth, RestaurantController.createRestaurant);

// Routes for specific items (Actual path will be: /api/restaurants/:id)
// GET is public
router.get('/:id', RestaurantController.getRestaurantById);

// PATCH and DELETE are protected: You must be authenticated to even try to edit/delete
router.patch('/:id', AuthMiddleware.requireAuth, RestaurantController.updateRestaurant);
router.delete('/:id', AuthMiddleware.requireAuth, RestaurantController.deleteRestaurant);

module.exports = router;