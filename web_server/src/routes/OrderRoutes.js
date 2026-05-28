const express = require('express');
const OrderController = require('../controllers/OrderController');
const AuthMiddleware = require('../middlewares/AuthMiddleware');

const router = express.Router();

// ------------------------------------------------------------------
// CRITICAL LOGIC: Apply the AuthMiddleware to ALL routes in this file.
// By placing this at the top, every route below it is strictly protected.
// It acts as a gatekeeper that ensures only authenticated requests pass through.
// ------------------------------------------------------------------
router.use(AuthMiddleware.requireAuth);

// Routes for the root collection 
// Actual path will be: GET or POST /api/orders
router.get('/', OrderController.getUserOrders);
router.post('/', OrderController.createOrder);

// Routes for a specific order
// Actual path will be: GET, PATCH, or DELETE /api/orders/:id
router.get('/:id', OrderController.getOrderById);
router.patch('/:id', OrderController.updateOrder);
router.delete('/:id', OrderController.deleteOrder);

module.exports = router;