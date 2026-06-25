const RestaurantModel = require('../models/RestaurantModel');
const ProductModel = require('../models/ProductModel');

const SearchController = {
    /**
     * @description Searches for restaurants and products where the query string is included in their name OR description
     * @route GET /api/search/:query
     * @param {Object} req - The Express request object (contains search string in params.query)
     * @param {Object} res - The Express response object
     * @returns {Object} 200 OK with an object containing arrays of matched restaurants and products
     */
    searchGlobally: async (req, res) => {
        try {
            // 1. Extract the search term from the URL parameters
            const searchQuery = req.params.query;
            
            // Edge case: If the query parameter is somehow missing
            if (!searchQuery) {
                return res.status(400).json({ error: "Search query is required" });
            }

            // 2. Fetch data directly from MongoDB using a case-insensitive Regular Expression
            // This replaces the manual .filter() and .toLowerCase() array logic
            const matchedRestaurants = await RestaurantModel.find({
                $or: [
                    { name: { $regex: searchQuery, $options: 'i' } },
                    { description: { $regex: searchQuery, $options: 'i' } }
                ]
            });

            const matchedProducts = await ProductModel.find({
                $or: [
                    { name: { $regex: searchQuery, $options: 'i' } },
                    { description: { $regex: searchQuery, $options: 'i' } }
                ]
            });

            return res.status(200).json({
                restaurants: matchedRestaurants,
                products: matchedProducts
            });
        } catch (error) {
            return res.status(500).json({ error: "Database error during search" });
        }
    }
};

module.exports = SearchController;