const OrderModel = require('../models/OrderModel');
const RestaurantModel = require('../models/RestaurantModel');

const OrderController = {
    /**
     * @description Creates a new order for the authenticated user
     * @route POST /api/orders
     * @param {Object} req - The Express request object (data in body, user ID in req.userId)
     * @param {Object} res - The Express response object
     * @returns {Object} 201 Created with a Location header, or 400 if validation fails
     */
    createOrder: (req, res) => {
        const userId = req.userId;
        const orderData = req.body;

        // Edge case: Ensure the user actually sent items to order
        if (!orderData.items || !Array.isArray(orderData.items) || orderData.items.length === 0) {
            return res.status(400).json({ error: "Order must contain items" });
        }

        // Edge case: restaurantId must be provided and must reference a real restaurant
        if (!orderData.restaurantId) {
            return res.status(400).json({ error: "restaurantId is required" });
        }
        if (!RestaurantModel.getRestaurantById(orderData.restaurantId)) {
            return res.status(404).json({ error: "Restaurant not found" });
        }

        // Validate that delivery location was provided by the Cart
        if (orderData.deliveryLat === undefined || orderData.deliveryLng === undefined) {
            return res.status(400).json({ error: "Delivery coordinates (lat and lng) are required to place an order" });
        }

        // Allow-listing (Security Filter): Pack only the allowed fields to prevent injection
        const safeOrderData = {
            restaurantId: orderData.restaurantId,
            items: orderData.items,
            total: orderData.total,
            deliveryLat: orderData.deliveryLat,
            deliveryLng: orderData.deliveryLng
        };
        
        // Create the order using the injected user ID
        const newOrder = OrderModel.createOrder(userId, safeOrderData);

        // Assignment requirement: Return 201 Created with a Location header and empty body
        res.location(`/api/orders/${newOrder.id}`);
        return res.status(201).send();
    },
    
    /**
     * @description Retrieves all orders placed by the currently authenticated user
     * @route GET /api/orders
     * @param {Object} req - The Express request object (contains req.userId injected by AuthMiddleware)
     * @param {Object} res - The Express response object
     * @returns {Object} 200 OK with an array of the user's orders
     */
    getUserOrders: (req, res) => {
        const userId = req.userId; // This was attached by our AuthMiddleware!
        
        // Fetch only the orders belonging to this specific user
        const orders = OrderModel.getOrdersByUserId(userId);
        
        return res.status(200).json(orders);
    },

    /**
     * @description Retrieves a specific order by its ID, ensuring it belongs to the authenticated user
     * @route GET /api/orders/:id
     * @param {Object} req - The Express request object
     * @param {Object} res - The Express response object
     * @returns {Object} 200 OK with the order object, or 404 if not found/unauthorized
     */
    getOrderById: (req, res) => {
        const orderId = req.params.id;
        const order = OrderModel.getOrderById(orderId);

        // Security check: Order must exist AND belong to the exact user making the request
        if (!order || order.userId !== req.userId) {
            return res.status(404).json({ error: "Order not found" });
        }

        return res.status(200).json(order);
    },

    /**
     * @description Updates an existing order, ensuring it belongs to the authenticated user
     * @route PATCH /api/orders/:id
     * @param {Object} req - The Express request object
     * @param {Object} res - The Express response object
     * @returns {Object} 204 No Content on success, 400 for forbidden fields, or 404 if not found
     */
    updateOrder: (req, res) => {
        const orderId = req.params.id;
        const updateData = req.body;

        // Security check: Client MUST NOT update the order ID or the user ID it belongs to
        if (updateData.id || updateData.userId) {
            return res.status(400).json({ error: "Cannot update order ID or user ID" });
        }

        // First, check if the order exists and belongs to the user
        const existingOrder = OrderModel.getOrderById(orderId);
        if (!existingOrder || existingOrder.userId !== req.userId) {
            return res.status(404).json({ error: "Order not found" });
        }

        // If safe, perform the update
        OrderModel.updateOrder(orderId, updateData);
        
        return res.status(204).send();
    },

    /**
     * @description Deletes an order, ensuring it belongs to the authenticated user
     * @route DELETE /api/orders/:id
     * @param {Object} req - The Express request object
     * @param {Object} res - The Express response object
     * @returns {Object} 204 No Content on success, or 404 if not found
     */
    deleteOrder: (req, res) => {
        const orderId = req.params.id;
        
        // Check if the order exists and belongs to the user
        const existingOrder = OrderModel.getOrderById(orderId);
        if (!existingOrder || existingOrder.userId !== req.userId) {
            return res.status(404).json({ error: "Order not found" });
        }

        // If safe, perform the deletion
        OrderModel.deleteOrder(orderId);
        
        return res.status(204).send();
    }
    
};

module.exports = OrderController;