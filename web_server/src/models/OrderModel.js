const crypto = require('crypto');

// Our In-Memory database array for orders
const orders = [];

const OrderModel = {
    /**
     * @description Creates a new order in the system and links it to a user
     * @param {string} userId - The unique ID of the user placing the order
     * @param {Object} orderData - Order details including restaurantId, items, total, deliveryLat, and deliveryLng
     * @returns {Object} The newly created order object
     */
    createOrder: (userId, orderData) => {
        const newOrder = {
            ...orderData,
            userId: userId,
            id: crypto.randomUUID()
        };
        
        orders.push(newOrder);
        return newOrder;
    },

    /**
     * @description Retrieves all orders belonging to a specific user
     * @param {string} userId - The unique ID of the user
     * @returns {Array} An array containing only the order objects of this user
     */
    getOrdersByUserId: (userId) => {
        return orders.filter(order => order.userId === userId);
    },

    /**
     * @description Finds a specific order by its own ID
     * @param {string} orderId - The unique UUID of the order
     * @returns {Object|undefined} The order object if found, or undefined
     */
    getOrderById: (orderId) => {
        return orders.find(order => order.id === orderId);
    },

    /**
     * @description Updates an existing order's details
     * @param {string} orderId - The unique UUID of the order
     * @param {Object} updateData - The fields to update (e.g., status of the order)
     * @returns {Object|undefined} The updated order object, or undefined if not found
     */
    updateOrder: (orderId, updateData) => {
        const index = orders.findIndex(order => order.id === orderId);
        // Edge case: order doesn't exist
        if (index === -1) {
            return undefined;
        }

        const updatedOrder = Object.assign({}, orders[index], updateData);
        
        // Security fallback: Prevent overriding core structural IDs
        updatedOrder.id = orders[index].id;
        updatedOrder.userId = orders[index].userId;

        orders[index] = updatedOrder;
        return updatedOrder;
    },

    /**
     * @description Deletes an order from the memory
     * @param {string} orderId - The unique UUID of the order
     * @returns {boolean} True if deleted successfully, False if not found
     */
    deleteOrder: (orderId) => {
        const index = orders.findIndex(order => order.id === orderId);
        // Edge case: order doesn't exist
        if (index === -1) {
            return false;
        }

        orders.splice(index, 1);
        return true;
    }
};

module.exports = OrderModel;