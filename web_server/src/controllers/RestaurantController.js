const RestaurantModel = require('../models/RestaurantModel');
const ProductModel = require('../models/ProductModel');
const TcpClientService = require('../services/TcpClientService');

const RestaurantController = {
    /**
     * @description Retrieves all restaurants from the memory
     * @route GET /api/restaurants
     * @param {Object} req - The Express request object containing client data
     * @param {Object} res - The Express response object used to send data back
     * @returns {Object} 200 OK with an array of restaurant objects
     */
    getAllRestaurants: (req, res) => {
        const restaurants = RestaurantModel.getAllRestaurants();
        return res.status(200).json(restaurants);
    },

    /**
     * @description Retrieves a specific restaurant by its ID
     * @route GET /api/restaurants/:id
     * @param {Object} req - The Express request object, holding the ID in params
     * @param {Object} res - The Express response object
     * @returns {Object} 200 OK with the restaurant object, or 404 if not found
     */
    getRestaurantById: (req, res) => {
        const restaurantId = req.params.id;
        const restaurant = RestaurantModel.getRestaurantById(restaurantId);
        // Edge case: restaurant doesnt exist (model returns 'undefined')
        if (!restaurant) {
            return res.status(404).json({ error: "Restaurant not found" });
        }

        return res.status(200).json(restaurant);
    },

    /**
     * @description Creates a new restaurant in the system
     * @route POST /api/restaurants
     * @param {Object} req - The Express request object, holding data in the body
     * @param {Object} res - The Express response object
     * @returns {Object} 201 Created with a Location header and empty body, or 400 if validation fails
     */
    createRestaurant: (req, res) => {
        const data = req.body;

        // Edge case: Client must provide a restaurant name
        if (!data.name) {
            return res.status(400).json({ error: "Name is required" });
        }

        const createData = { name: data.name };
        if (data.description !== undefined) createData.description = data.description;
        if (data.category !== undefined) createData.category = data.category;
        if (data.image !== undefined) createData.image = data.image;
        if (data.lat !== undefined) createData.lat = data.lat;
        if (data.lng !== undefined) createData.lng = data.lng;
        if (data.promoted !== undefined) createData.promoted = Boolean(data.promoted);
        const newRestaurant = RestaurantModel.createRestaurant(createData);

        // Assignment requirement: Return 201 Created with a Location header and empty body
        res.location(`/api/restaurants/${newRestaurant.id}`);
        return res.status(201).json(newRestaurant);
    },

/**
     * @description Updates existing fields of a restaurant
     * @route PATCH /api/restaurants/:id
     * @param {Object} req - The Express request object (ID in params, updates in body)
     * @param {Object} res - The Express response object
     * @returns {Object} 204 No Content on success, 400 for bad fields, or 404 if not found
     */
    updateRestaurant: (req, res) => {
        const restaurantId = req.params.id;
        const updateData = req.body;

        // Edge case: Client MUST NOT update id, if he tries it is an error
        if (updateData.id) {
            return res.status(400).json({ error: "Cannot update restaurant ID" });
        }

        // ==========================================
        // Allow-listing (Security Filter)
        // ==========================================
        const safeUpdateData = {};

        // Extract ONLY the fields we allow the client to change
        if (updateData.name !== undefined) { safeUpdateData.name = updateData.name;}

        // if (updateData.phone !== undefined) { safeUpdateData.phone = updateData.phone;}
        // if (updateData.address !== undefined) { safeUpdateData.address = updateData.address; }
        if (updateData.description !== undefined) { safeUpdateData.description = updateData.description;}
        if (updateData.category !== undefined) safeUpdateData.category = updateData.category;
        if (updateData.image !== undefined) safeUpdateData.image = updateData.image;
        if (updateData.lat !== undefined) safeUpdateData.lat = updateData.lat;
        if (updateData.lng !== undefined) safeUpdateData.lng = updateData.lng;
        if (updateData.promoted !== undefined) safeUpdateData.promoted = Boolean(updateData.promoted);
        // Edge case: If the client sent a completely irrelevant body (e.g., {"fifi": "blabla"})
        // safeUpdateData will be empty. We should let them know they sent bad data.
        if (Object.keys(safeUpdateData).length === 0) {
            return res.status(400).json({ error: "No valid fields provided for update" });
        }
        // ==========================================

        // Update using ONLY the filtered, safe data
        const updatedRestaurant = RestaurantModel.updateRestaurant(restaurantId, safeUpdateData);

        // Edge case: restaurant doesn't exist (model returned undefined)
        if (!updatedRestaurant) {
            return res.status(404).json({ error: "Restaurant not found" });
        }

        // Assignment requirement: Successful update returns the updated object so React can refresh the view instantly
        return res.status(200).json(updatedRestaurant);
    },

    /**
     * @description Deletes a restaurant from the system and cascades deletion to all its products, syncing with the C++ server
     * @route DELETE /api/restaurants/:id
     * @param {Object} req - The Express request object
     * @param {Object} res - The Express response object
     * @returns {Object} 204 No Content on success, or 404 if not found
     */
    deleteRestaurant: async (req, res) => {
        const restaurantId = req.params.id;
        
        // Edge case: check if restaurant exists before doing anything
        const restaurant = RestaurantModel.getRestaurantById(restaurantId);
        if (!restaurant) {
            return res.status(404).json({ error: "Restaurant not found" });
        }

        // Fetch all products belonging to this restaurant to process C++ deletions
        const restaurantProducts = ProductModel.getProductsByRestaurantId(restaurantId);

        for (const product of restaurantProducts) {
            const productId = product.id;
            
            // Retrieve all users who viewed this specific product
            const viewingUsers = ProductModel.getUsersWhoViewedProduct(productId);

            if (viewingUsers.length > 0) {
                // Translate the product ID to C++ format
                const mappedProductId = TcpClientService.getMappedProductId(productId);

                // Loop through each user and send a DELETE command to the C++ server
                for (const userId of viewingUsers) {
                    const mappedUserId = TcpClientService.getMappedUserId(userId);
                    const commandString = `DELETE ${mappedUserId} ${mappedProductId}`;

                    try {
                        // Await ensures commands are sent sequentially
                        await TcpClientService.sendCommand(commandString);
                    } catch (error) {
                        console.error(`Failed to delete product view history for user ${userId} in C++ server:`, error);
                    }
                }
            }
            
            // Clean up the tracking memory in Node.js to prevent memory leaks
            ProductModel.removeProductViewTracking(productId);
        }

        // Cascade: remove all products that belonged to this restaurant
        ProductModel.deleteProductsByRestaurantId(restaurantId);

        // Delete the restaurant itself
        RestaurantModel.deleteRestaurant(restaurantId);

        // Assignment requirement: Successful deletion returns 204 No Content
        return res.status(204).send();
    }
};

module.exports = RestaurantController;