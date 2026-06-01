const ProductModel = require('../models/ProductModel');
const RestaurantModel = require('../models/RestaurantModel');
const TcpClientService = require('../services/TcpClientService');
const UserModel = require('../models/UserModel');

const ProductController = {
    /**
     * @description Retrieves the entire menu (all products) for a specific restaurant
     * @route GET /api/restaurants/:id/products
     * @param {Object} req - The Express request object (restaurant ID in params.id)
     * @param {Object} res - The Express response object
     * @returns {Object} 200 OK with an array of product objects
     */
    getMenu: (req, res) => {
        const restaurantId = req.params.id;

        // Edge case: restaurant must exist before listing its products
        if (!RestaurantModel.getRestaurantById(restaurantId)) {
            return res.status(404).json({ error: "Restaurant not found" });
        }

        const menu = ProductModel.getProductsByRestaurantId(restaurantId);

        // If there are no products, 'menu' will be an empty array [], which is completely valid.
        return res.status(200).json(menu);
    },

    /**
     * @description Creates a new product and adds it to the restaurant's menu
     * @route POST /api/restaurants/:id/products
     * @param {Object} req - The Express request object (restaurant ID in params, data in body)
     * @param {Object} res - The Express response object
     * @returns {Object} 201 Created with a Location header and empty body, or 400 if validation fails
     */
    createProduct: (req, res) => {
        const restaurantId = req.params.id;
        const data = req.body;

        // Edge case: restaurant must exist before adding a product to it
        if (!RestaurantModel.getRestaurantById(restaurantId)) {
            return res.status(404).json({ error: "Restaurant not found" });
        }

        // Edge case: A product must have at least a name
        if (!data.name) {
            return res.status(400).json({ error: "Product name is required" });
        }

        // Create the product linked to the specific restaurant
        const newProduct = ProductModel.createProduct(restaurantId, data);

        // Assignment requirement: Return 201 Created with a Location header and empty body
        res.location(`/api/restaurants/${restaurantId}/products/${newProduct.id}`);
        return res.status(201).send();
    },

    /**
     * @description Retrieves a specific product and asynchronously updates the C++ viewing history if the user is authenticated
     * @route GET /api/restaurants/:id/products/:pId
     * @param {Object} req - The Express request object
     * @param {Object} res - The Express response object
     * @returns {Object} 200 OK with the product object, or 404 if not found
     */
    getProductById: async (req, res) => {
        const productId = req.params.pId;
        const product = ProductModel.getProductById(productId);
        const userId = req.headers['x-user-id'];
        const userExists = UserModel.findUserById(userId);
        // Edge case: product doesn't exist, or it exists but belongs to a different restaurant
        if (!product || product.restaurantId !== req.params.id) {
            return res.status(404).json({ error: "Product not found" });
        }

        // Logic for C++ Recommendation Engine Integration
        // We check manually for the header (if there is a logged-in user) because viewing a product does NOT require the client to be a loggen-in user
        // Only if the user is logged-in we preform the C++ logic ()
        if (userId && userExists) {
            try {
                // 1. Translate UUIDs to C++ compatible integers
                const mappedUserId = TcpClientService.getMappedUserId(userId);
                const mappedProductId = TcpClientService.getMappedProductId(productId);

                // 2. Construct the exact command string required by Ex2 C++ server.
                // NOTE: Change "POST" to whatever specific string our C++ server expects for a viewing action!
                const commandString = `POST ${mappedUserId} ${mappedProductId}`;

                // 3. Send the command and wait for the Promise to resolve
                await TcpClientService.sendCommand(commandString);
                
                // (Optional) console.log("Successfully updated viewing history in C++ server");
            } catch (error) {
                // 4. If the C++ server is down, we catch the error here so the Node server does not crash.
                // The client will still receive the product details normally below.
                console.error("Failed to update recommendation engine:", error);
            }
        }

        // Return the product details to the client regardless of the C++ server status
        return res.status(200).json(product);
    },

    /**
     * @description Updates existing fields of a specific product
     * @route PATCH /api/restaurants/:id/products/:pId
     * @param {Object} req - The Express request object
     * @param {Object} res - The Express response object
     * @returns {Object} 204 No Content on success, 400 for forbidden fields, or 404 if not found
     */
    updateProduct: (req, res) => {
        const productId = req.params.pId;
        const updateData = req.body;

        // Security check: Client MUST NOT update the product ID or its parent restaurant ID
        if (updateData.id || updateData.restaurantId) {
            return res.status(400).json({ error: "Cannot update product ID or restaurant ID" });
        }

        // Edge case: product doesn't exist, or belongs to a different restaurant than the URL
        const existingProduct = ProductModel.getProductById(productId);
        if (!existingProduct || existingProduct.restaurantId !== req.params.id) {
            return res.status(404).json({ error: "Product not found" });
        }

        ProductModel.updateProduct(productId, updateData);

        return res.status(204).send();
    },

    /**
     * @description Deletes a product from the restaurant's menu
     * @route DELETE /api/restaurants/:id/products/:pId
     * @param {Object} req - The Express request object
     * @param {Object} res - The Express response object
     * @returns {Object} 204 No Content on success, or 404 if not found
     */
    deleteProduct: (req, res) => {
        const productId = req.params.pId;

        // Edge case: product doesn't exist, or belongs to a different restaurant than the URL
        const existingProduct = ProductModel.getProductById(productId);
        if (!existingProduct || existingProduct.restaurantId !== req.params.id) {
            return res.status(404).json({ error: "Product not found" });
        }

        ProductModel.deleteProduct(productId);

        return res.status(204).send();
    }
};

module.exports = ProductController;
