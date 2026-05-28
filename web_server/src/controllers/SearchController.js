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
    searchGlobally: (req, res) => {
        // 1. Extract the search term from the URL parameters
        const searchQuery = req.params.query;
        // Edge case: If the query parameter is somehow missing
        if (!searchQuery) {
            return res.status(400).json({ error: "Search query is required" });
        }

        // 2. Convert the search term to lowercase to ensure a case-insensitive search
        const lowerCaseQuery = searchQuery.toLowerCase();

        // 3. Fetch absolutely all data from both models
        const allRestaurants = RestaurantModel.getAllRestaurants();
        const allProducts = ProductModel.getAllProducts();

        // 4. Filter restaurants by checking BOTH name and description
        const matchedRestaurants = allRestaurants.filter(restaurant => {
            // Check if name exists and includes the query
            const matchName = restaurant.name && restaurant.name.toLowerCase().includes(lowerCaseQuery);
            // Check if description exists and includes the query
            const matchDesc = restaurant.description && restaurant.description.toLowerCase().includes(lowerCaseQuery);
            
            // Return true if EITHER the name OR the description matches
            return matchName || matchDesc;
        });

        // Filter products by checking BOTH name and description
        const matchedProducts = allProducts.filter(product => {
            // Check if name exists and includes the query
            const matchName = product.name && product.name.toLowerCase().includes(lowerCaseQuery);
            // Check if description exists and includes the query
            const matchDesc = product.description && product.description.toLowerCase().includes(lowerCaseQuery);
            
            // Return true if EITHER the name OR the description matches
            return matchName || matchDesc;
        });

        return res.status(200).json({
            restaurants: matchedRestaurants,
            products: matchedProducts
        });
    }
};

module.exports = SearchController;