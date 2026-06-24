const ProductModel = require('../models/ProductModel');
const RestaurantModel = require('../models/RestaurantModel');

const ProductController = {
    /**
     * @description Retrieves the entire menu (all products) for a specific restaurant
     * @route GET /api/restaurants/:id/products
     * @param {Object} req - The Express request object (restaurant ID in params.id)
     * @param {Object} res - The Express response object
     * @returns {Object} 200 OK with an array of product objects
     */
    getMenu: async (req, res) => {
        const restaurantId = req.params.id;

        try {
            // Edge case: restaurant must exist before listing its products
            const restaurant = await RestaurantModel.findById(restaurantId);
            if (!restaurant) {
                return res.status(404).json({ error: "Restaurant not found" });
            }

            const menu = await ProductModel.find({ restaurantId: restaurantId });

            // If there are no products, 'menu' will be an empty array [], which is completely valid.
            return res.status(200).json(menu);
        } catch (error) {
            return res.status(500).json({ error: "Database error" });
        }
    },

    /**
     * @description Creates a new product and adds it to the restaurant's menu
     * @route POST /api/restaurants/:id/products
     * @param {Object} req - The Express request object (restaurant ID in params, data in body)
     * @param {Object} res - The Express response object
     * @returns {Object} 201 Created with a Location header and empty body, or 400 if validation fails
     */
    createProduct: async (req, res) => {
        const restaurantId = req.params.id;
        const data = req.body;

        try {
            // Edge case: restaurant must exist before adding a product to it
            const restaurant = await RestaurantModel.findById(restaurantId);
            if (!restaurant) {
                return res.status(404).json({ error: "Restaurant not found" });
            }

            // Edge case: A product must have at least a name
            if (!data.name) {
                return res.status(400).json({ error: "Product name is required" });
            }

            // Create the product linked to the specific restaurant
            const createData = { ...data, restaurantId: restaurantId };
            const newProduct = await ProductModel.create(createData);

            // Assignment requirement: Return 201 Created with a Location header and empty body
            res.location(`/api/restaurants/${restaurantId}/products/${newProduct.id}`);
            return res.status(201).send();
        } catch (error) {
            return res.status(500).json({ error: "Failed to create product" });
        }
    },

    /**
     * @description Retrieves a specific product
     * @route GET /api/restaurants/:id/products/:pId
     * @param {Object} req - The Express request object
     * @param {Object} res - The Express response object
     * @returns {Object} 200 OK with the product object, or 404 if not found
     */
    getProductById: async (req, res) => {
        try {
            const productId = req.params.pId;
            const product = await ProductModel.findById(productId);
            
            // Edge case: product doesn't exist, or it exists but belongs to a different restaurant
            if (!product || product.restaurantId.toString() !== req.params.id) {
                return res.status(404).json({ error: "Product not found" });
            }

            return res.status(200).json(product);
        } catch (error) {
            return res.status(500).json({ error: "Database error" });
        }
    },

    /**
     * @description Updates existing fields of a specific product
     * @route PATCH /api/restaurants/:id/products/:pId
     * @param {Object} req - The Express request object
     * @param {Object} res - The Express response object
     * @returns {Object} 204 No Content on success, 400 for forbidden fields, or 404 if not found
     */
    updateProduct: async (req, res) => {
        try {
            const productId = req.params.pId;
            const updateData = req.body;

            // Security check: Client MUST NOT update the product ID or its parent restaurant ID
            if (updateData.id || updateData.restaurantId) {
                return res.status(400).json({ error: "Cannot update product ID or restaurant ID" });
            }

            // Edge case: product doesn't exist, or belongs to a different restaurant than the URL
            const existingProduct = await ProductModel.findById(productId);
            if (!existingProduct || existingProduct.restaurantId.toString() !== req.params.id) {
                return res.status(404).json({ error: "Product not found" });
            }

            await ProductModel.findByIdAndUpdate(productId, updateData);

            return res.status(204).send();
        } catch (error) {
            return res.status(500).json({ error: "Failed to update product" });
        }
    },

    /**
     * @description Deletes a product from the restaurant's menu
     * @route DELETE /api/restaurants/:id/products/:pId
     * @param {Object} req - The Express request object
     * @param {Object} res - The Express response object
     * @returns {Object} 204 No Content on success, or 404 if not found
     */
    deleteProduct: async (req, res) => {
        try {
            const productId = req.params.pId;

            // Edge case: product doesn't exist, or belongs to a different restaurant than the URL
            const existingProduct = await ProductModel.findById(productId);
            if (!existingProduct || existingProduct.restaurantId.toString() !== req.params.id) {
                return res.status(404).json({ error: "Product not found" });
            }

            // Delete from the DB
            await ProductModel.findByIdAndDelete(productId);

            return res.status(204).send();
        } catch (error) {
            return res.status(500).json({ error: "Failed to delete product" });
        }
    }
};

module.exports = ProductController;