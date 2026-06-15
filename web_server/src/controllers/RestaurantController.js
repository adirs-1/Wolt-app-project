const RestaurantModel = require('../models/RestaurantModel');
const ProductModel = require('../models/ProductModel');
const TcpClientService = require('../services/TcpClientService');

const RestaurantController = {
    /**
     * @description Retrieves all restaurants from the memory
     * @route GET /api/restaurants
     */
    getAllRestaurants: (req, res) => {
        const restaurants = RestaurantModel.getAllRestaurants();
        return res.status(200).json(restaurants);
    },

    /**
     * @description Retrieves a specific restaurant by its ID
     * @route GET /api/restaurants/:id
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
     */
    createRestaurant: (req, res) => {
        const data = req.body;

        // Edge case: Client must provide a restaurant name
        if (!data.name) {
            return res.status(400).json({ error: "Name is required" });
        }

        const createData = { name: data.name };
        
        // Securely extract the user ID. 
        // Depending on the AuthMiddleware, it might be in req.user.id OR req.userId.
        const userId = (req.user && req.user.id) ? req.user.id : req.userId;
        
        // Assign the correct user ID as the owner
        createData.ownerId = userId;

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
     */
    updateRestaurant: (req, res) => {
        const restaurantId = req.params.id;
        const updateData = req.body;

        // Fetch the existing restaurant to verify ownership BEFORE updating
        const existingRestaurant = RestaurantModel.getRestaurantById(restaurantId);
        
        if (!existingRestaurant) {
            return res.status(404).json({ error: "Restaurant not found" });
        }

        // Securely extract the user ID for comparison
        const userId = (req.user && req.user.id) ? req.user.id : req.userId;

        // Prevent owners from editing restaurants that belong to other owners.
        if (existingRestaurant.ownerId !== userId) {
            return res.status(403).json({ error: "Forbidden: You are not the owner of this restaurant." });
        }

        // Edge case: Client MUST NOT update id, if he tries it is an error
        if (updateData.id) {
            return res.status(400).json({ error: "Cannot update restaurant ID" });
        }

        // Allow-listing (Security Filter)
        const safeUpdateData = {};

        if (updateData.name !== undefined) { safeUpdateData.name = updateData.name;}
        if (updateData.description !== undefined) { safeUpdateData.description = updateData.description;}
        if (updateData.category !== undefined) safeUpdateData.category = updateData.category;
        if (updateData.image !== undefined) safeUpdateData.image = updateData.image;
        if (updateData.lat !== undefined) safeUpdateData.lat = updateData.lat;
        if (updateData.lng !== undefined) safeUpdateData.lng = updateData.lng;
        if (updateData.promoted !== undefined) safeUpdateData.promoted = Boolean(updateData.promoted);
        
        if (Object.keys(safeUpdateData).length === 0) {
            return res.status(400).json({ error: "No valid fields provided for update" });
        }

        const updatedRestaurant = RestaurantModel.updateRestaurant(restaurantId, safeUpdateData);

        return res.status(200).json(updatedRestaurant);
    },

    /**
     * @description Deletes a restaurant from the system and cascades deletion to all its products
     * @route DELETE /api/restaurants/:id
     */
    deleteRestaurant: async (req, res) => {
        const restaurantId = req.params.id;
        
        const restaurant = RestaurantModel.getRestaurantById(restaurantId);
        if (!restaurant) {
            return res.status(404).json({ error: "Restaurant not found" });
        }
        
        // Securely extract the user ID for comparison
        const userId = (req.user && req.user.id) ? req.user.id : req.userId;

        // Prevent owners from deleting restaurants that belong to other owners.
        if (restaurant.ownerId !== userId) {
            return res.status(403).json({ error: "Forbidden: You are not the owner of this restaurant." });
        }

        const restaurantProducts = ProductModel.getProductsByRestaurantId(restaurantId);

        for (const product of restaurantProducts) {
            const productId = product.id;
            
            const viewingUsers = ProductModel.getUsersWhoViewedProduct(productId);

            if (viewingUsers.length > 0) {
                const mappedProductId = TcpClientService.getMappedProductId(productId);

                for (const userId of viewingUsers) {
                    const mappedUserId = TcpClientService.getMappedUserId(userId);
                    const commandString = `DELETE ${mappedUserId} ${mappedProductId}`;

                    try {
                        await TcpClientService.sendCommand(commandString);
                    } catch (error) {
                        console.error(`Failed to delete product view history for user ${userId} in C++ server:`, error);
                    }
                }
            }
            
            ProductModel.removeProductViewTracking(productId);
        }

        ProductModel.deleteProductsByRestaurantId(restaurantId);
        RestaurantModel.deleteRestaurant(restaurantId);

        return res.status(204).send();
    }
};

module.exports = RestaurantController;