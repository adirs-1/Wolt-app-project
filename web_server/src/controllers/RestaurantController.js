const RestaurantModel = require('../models/RestaurantModel');
const ProductModel = require('../models/ProductModel');

const RestaurantController = {
    /**
     * @description Retrieves all restaurants from the database
     * @route GET /api/restaurants
     */
    getAllRestaurants: async (req, res) => {
        try {
            const restaurants = await RestaurantModel.find();
            return res.status(200).json(restaurants);
        } catch (error) {
            return res.status(500).json({ error: "Database error" });
        }
    },

    /**
     * @description Retrieves a specific restaurant by its ID
     * @route GET /api/restaurants/:id
     */
    getRestaurantById: async (req, res) => {
        try {
            const restaurantId = req.params.id;
            const restaurant = await RestaurantModel.findById(restaurantId);
            
            // Edge case: restaurant doesnt exist
            if (!restaurant) {
                return res.status(404).json({ error: "Restaurant not found" });
            }

            return res.status(200).json(restaurant);
        } catch (error) {
            return res.status(500).json({ error: "Database error" });
        }
    },

    /**
     * @description Creates a new restaurant in the system
     * @route POST /api/restaurants
     */
    createRestaurant: async (req, res) => {
        const data = req.body;

        // Edge case: Client must provide a restaurant name
        if (!data.name) {
            return res.status(400).json({ error: "Name is required" });
        }

        const createData = { name: data.name };
        
        // Securely extract the user ID. 
        const userId = (req.user && req.user.id) ? req.user.id : req.userId;
        
        // Assign the correct user ID as the owner
        createData.ownerId = userId;

        if (data.description !== undefined) createData.description = data.description;
        if (data.category !== undefined) createData.category = data.category;
        if (data.image !== undefined) createData.image = data.image;
        if (data.lat !== undefined) createData.lat = data.lat;
        if (data.lng !== undefined) createData.lng = data.lng;
        if (data.promoted !== undefined) createData.promoted = Boolean(data.promoted);
        
        try {
            const newRestaurant = await RestaurantModel.create(createData);

            // Assignment requirement: Return 201 Created with a Location header and empty body
            res.location(`/api/restaurants/${newRestaurant.id}`);
            return res.status(201).json(newRestaurant);
        } catch (error) {
            return res.status(500).json({ error: "Failed to create restaurant" });
        }
    },

    /**
     * @description Updates existing fields of a restaurant
     * @route PATCH /api/restaurants/:id
     */
    updateRestaurant: async (req, res) => {
        const restaurantId = req.params.id;
        const updateData = req.body;

        try {
            // Fetch the existing restaurant to verify ownership BEFORE updating
            const existingRestaurant = await RestaurantModel.findById(restaurantId);
            
            if (!existingRestaurant) {
                return res.status(404).json({ error: "Restaurant not found" });
            }

            // Securely extract the user ID for comparison
            const userId = (req.user && req.user.id) ? req.user.id : req.userId;

            // Prevent owners from editing restaurants that belong to other owners.
            if (existingRestaurant.ownerId.toString() !== userId) {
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

            const updatedRestaurant = await RestaurantModel.findByIdAndUpdate(restaurantId, safeUpdateData, { returnDocument: 'after' });

            return res.status(200).json(updatedRestaurant);
        } catch (error) {
            return res.status(500).json({ error: "Failed to update restaurant" });
        }
    },

    /**
     * @description Deletes a restaurant from the system and cascades deletion to all its products
     * @route DELETE /api/restaurants/:id
     */
    deleteRestaurant: async (req, res) => {
        const restaurantId = req.params.id;
        
        try {
            const restaurant = await RestaurantModel.findById(restaurantId);
            if (!restaurant) {
                return res.status(404).json({ error: "Restaurant not found" });
            }
            
            // Securely extract the user ID for comparison
            const userId = (req.user && req.user.id) ? req.user.id : req.userId;

            // Prevent owners from deleting restaurants that belong to other owners.
            if (restaurant.ownerId.toString() !== userId) {
                return res.status(403).json({ error: "Forbidden: You are not the owner of this restaurant." });
            }

            // Delete all products from the database where restaurantId matches
            await ProductModel.deleteMany({ restaurantId: restaurantId });
            
            // Delete the restaurant itself
            await RestaurantModel.findByIdAndDelete(restaurantId);

            return res.status(204).send();
        } catch (error) {
            return res.status(500).json({ error: "Failed to delete restaurant" });
        }
    }
};

module.exports = RestaurantController;