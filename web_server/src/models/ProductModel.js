const crypto = require('crypto');

// Our In-Memory database for products
const products = [];
// A Map to track which users viewed which products
// Key: productId (string), Value: Set of userIds (Set<string>)
const productViewsTracker = new Map();

const ProductModel = {
    /**
     * @route POST http://foo.com/api/restaurants/:id/products
     * @description Creates a new product and links it to a specific restaurant.
     * @param {string} restaurantId - The ID of the restaurant this product belongs to.
     * @param {Object} data - The product data (e.g., name, price, description).
     * @returns {Object} The newly created product object.
     */
    createProduct: (restaurantId, data) => {
        const newProduct = {
            ...data,
            restaurantId: restaurantId, // Foreign key linking to the restaurant
            id: crypto.randomUUID()
        };
        products.push(newProduct);
        return newProduct;
    },

    /**
     * @route GET http://foo.com/api/restaurants/:id/products
     * @description Retrieves the entire menu (all products) for a specific restaurant.
     * @param {string} restaurantId - The ID of the restaurant.
     * @returns {Array} An array of product objects belonging to the restaurant.
     */
    getProductsByRestaurantId: (restaurantId) => {
        // Here we use 'filter' because a restaurant has MANY products
        return products.filter(product => product.restaurantId === restaurantId);
    },

    /**
     * @route GET http://foo.com/api/restaurants/:id/products/:pId
     * @description Finds a specific product by its own ID.
     * @param {string} id - The unique UUID of the product.
     * @returns {Object|undefined} The product object if found, or undefined.
     */
    getProductById: (id) => {
        return products.find(product => product.id === id);
    },

    /**
     * @route PATCH http://foo.com/api/restaurants/:id/products/:pId
     * @description Updates an existing product's details.
     * @param {string} id - The unique UUID of the product.
     * @param {Object} updateData - The fields to update.
     * @returns {Object|undefined} The updated product object, or undefined.
     */
    updateProduct: (id, updateData) => {
        const index = products.findIndex(product => product.id === id);
        
        // The product doesn't exist
        if (index === -1) {
            return undefined;
        }

        // Object.assign merges the updateData into the existing product.
        const updatedProduct = Object.assign({}, products[index], updateData);
        
        // Security fallback in the Model: Forcefully restore the original IDs 
        // just in case the controller accidentally passed them in updateData.
        // This is important because a client MUST NOT change Id
        updatedProduct.id = products[index].id;
        updatedProduct.restaurantId = products[index].restaurantId;

        products[index] = updatedProduct;
        return updatedProduct;
    },

    /**
     * @route DELETE http://foo.com/api/restaurants/:id/products/:pId
     * @description Deletes a product from the memory.
     * @param {string} id - The unique UUID of the product.
     * @returns {boolean} True if deleted successfully, False if not found.
     */
    deleteProduct: (id) => {
        const index = products.findIndex(product => product.id === id);
        
        if (index === -1) {
            return false;
        }

        products.splice(index, 1);
        return true;
    },

    /**
     * @description Retrieves all products across all restaurants for global search
     * @returns {Array} An array of all product objects
     */
    getAllProducts: () => {
        return products;
    },

    /**
     * @description Deletes all products belonging to a specific restaurant (used when a restaurant is deleted)
     * @param {string} restaurantId - The ID of the restaurant whose products should be removed
     */
    deleteProductsByRestaurantId: (restaurantId) => {
        for (let i = products.length - 1; i >= 0; i--) {
            if (products[i].restaurantId === restaurantId) {
                products.splice(i, 1);
            }
        }
    },
/**
     * @description Records that a specific user has viewed a specific product.
     * @route N/A - This is an internal Model function.
     * @param {string} productId - The unique UUID of the viewed product.
     * @param {string} userId - The unique UUID of the user who viewed the product.
     * @returns {void}
     */
    markProductAsViewed: (productId, userId) => {
        // Edge case: if user doesnt exist is treated in controller so we do 
        // not create a dependancy in UserModel
        
        // Edge case: product doesnt exist at all
        const productExists = products.find(p => p.id === productId);
        if(!productExists) {
            return undefined;
        }
        // If the product doesn't exist in our tracker yet, initialize an empty Set for it
        if (!productViewsTracker.has(productId)) {
            productViewsTracker.set(productId, new Set());
        }
        
        // Add the user to the product's Set of viewers (Set automatically handles duplicates)
        productViewsTracker.get(productId).add(userId);
    },

    /**
     * @description Retrieves a list of all user IDs who have viewed a specific product.
     * @route N/A - This is an internal Model function.
     * @param {string} productId - The unique UUID of the product.
     * @returns {Array<string>} An array of user UUIDs who viewed the product. Returns an empty array if none.
     */
    getUsersWhoViewedProduct: (productId) => {
        if (productViewsTracker.has(productId)) {
            // Convert the Set back to an Array so controllers can iterate over it easily
            return Array.from(productViewsTracker.get(productId));
        }
        return [];
    },

    /**
     * @description Removes the view tracking data for a specific product when it is permanently deleted.
     * @route N/A - This is an internal Model function.
     * @param {string} productId - The unique UUID of the deleted product.
     * @returns {void}
     */
    removeProductViewTracking: (productId) => {
        productViewsTracker.delete(productId);
    }
};

module.exports = ProductModel;