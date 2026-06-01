const crypto = require('crypto');

// Our In-Memory database for restaurants
const restaurants = [];

const RestaurantModel = {
    /**
     * @route POST /api/restaurants
     * @description Creates a new restaurant and saves it in memory.
     * @param {Object} data - The restaurant data (must contain at least 'name').
     * @returns {Object} The newly created restaurant object.
     */
    createRestaurant: (data) => {
        const newRestaurant = {
            ...data,
            id: crypto.randomUUID()
        };
        // Add the restaurant to the global arry
        restaurants.push(newRestaurant);
        return newRestaurant;
    },

    /**
     * @route GET /api/restaurants
     * @description Retrieves all restaurants from the memory.
     * @returns {Array} An array of all restaurant objects.
     */
    getAllRestaurants: () => {
        return restaurants;
    },

    /**
     * @route GET /api/restaurants/:id
     * @description Finds a specific restaurant by its ID.
     * @param {string} id - The unique UUID of the restaurant.
     * @returns {Object|undefined} The restaurant object if found, or undefined.
     */
    getRestaurantById: (id) => {
        return restaurants.find(restaurant => restaurant.id === id);
    },

    /**
     * @route PATCH /api/restaurants/:id
     * @description Updates an existing restaurant's details.
     * @param {string} id - The unique UUID of the restaurant.
     * @param {Object} updateData - The fields to update (e.g., { name: "New Name" }).
     * @returns {Object|undefined} The updated restaurant object, or undefined if not found.
     */
    updateRestaurant: (id, updateData) => {
        // First we find the index of the resaurant in the array
        const index = restaurants.findIndex(restaurant => restaurant.id === id);
        
        if (index === -1) {
            return undefined; // The restaurant doesn't exist
        }

        // Update the current objet with the new data
        // Object.assign takes the existing object and overrides it's field with the updated fields and puts it in a new object
        const updatedRestaurant = Object.assign({}, restaurants[index], updateData);

        // Security fallback: prevent updateData from ever overriding the immutable ID
        updatedRestaurant.id = restaurants[index].id;

        // Save the new updated object back to the array
        restaurants[index] = updatedRestaurant;
        
        return updatedRestaurant;
    },

    /**
     * @route DELETE /api/restaurants/:id
     * @description Deletes a restaurant from the memory.
     * @param {string} id - The unique UUID of the restaurant.
     * @returns {boolean} True if deleted successfully, False if restaurant was not found.
     */
    deleteRestaurant: (id) => {
        const index = restaurants.findIndex(restaurant => restaurant.id === id);
        
        if (index === -1) {
            return false; // The restaurant doesn't exist
        }

        // Delete 1 object (resaturant) in position 'index'
        restaurants.splice(index, 1);
        return true;
    }
}
module.exports = RestaurantModel;