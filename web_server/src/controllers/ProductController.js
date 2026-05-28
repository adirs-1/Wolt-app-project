const ProductModel = require('../models/ProductModel');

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
     * @description Retrieves a specific product from a restaurant's menu
     * @route GET /api/restaurants/:id/products/:pId
     * @param {Object} req - The Express request object (restaurant ID in params.id, product ID in params.pId)
     * @param {Object} res - The Express response object
     * @returns {Object} 200 OK with the product object, or 404 if not found
     */
    getProductById: (req, res) => {
        const productId = req.params.pId;
        const product = ProductModel.getProductById(productId);
        // Edge case: product doesn't exist
        if (!product) {
            return res.status(404).json({ error: "Product not found" });
        }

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

        const updatedProduct = ProductModel.updateProduct(productId, updateData);
        // Edge case: product doesn't exist
        if (!updatedProduct) {
            return res.status(404).json({ error: "Product not found" });
        }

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
        
        const isDeleted = ProductModel.deleteProduct(productId);
        // Edge case: product doesn't exist
        if (!isDeleted) {
            return res.status(404).json({ error: "Product not found" });
        }

        return res.status(204).send();
    }
};

module.exports = ProductController;