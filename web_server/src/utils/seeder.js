const UserModel = require('../models/UserModel');
const RestaurantModel = require('../models/RestaurantModel');
// We must import the ProductModel to save products in their own database array
const ProductModel = require('../models/ProductModel'); 

const seedRestaurants = require('./seedData');

/**
 * @description Initializes the in-memory database with a default admin user, restaurants, and their products.
 * Uses a relational approach: saves the restaurant first, gets its ID, then saves the products linked to that ID.
 */
const seedDatabase = () => {
    // 1. Check if the admin user already exists
    let admin = UserModel.findUserByUserEmail('admin@wolt.com');

    // 2. Create admin if not found
    if (!admin) {
        admin = UserModel.createUser({
            name: 'Wolt Admin',
            email: 'admin@wolt.com',
            password: 'AdminPassword123', 
            phone: '0501234567',
            role: 'owner', 
            image: '', 
            lat: 32.0853, 
            lng: 34.7818
        });
        console.log('✅ Admin user created successfully (admin@wolt.com).');
    }

    // 3. Check if restaurants are already seeded
    const existingRestaurants = RestaurantModel.getAllRestaurants();
    
    if (existingRestaurants.length === 0) {
        let totalProductsSeeded = 0;

        // Iterate over each restaurant in our seed data array
        seedRestaurants.forEach(restaurantData => {
            
            // Destructure the object to separate the 'products' array from the rest of the restaurant details
            // This prevents saving the products directly inside the restaurant object (maintaining database normalization)
            const { products, ...restOfRestaurantData } = restaurantData;
            
            // Prepare the restaurant object and attach the admin as the owner
            const dataToSave = {
                ...restOfRestaurantData,
                ownerId: admin.id
            };
            
            // Save the restaurant and get the newly created object (which includes its generated ID)
            const newRestaurant = RestaurantModel.createRestaurant(dataToSave);

            // Now, securely iterate over the extracted products and save them in the ProductModel
            if (products && Array.isArray(products)) {
                products.forEach(product => {
                    // Save product using the generated restaurant ID as the foreign key
                    ProductModel.createProduct(newRestaurant.id, product);
                    totalProductsSeeded++;
                });
            }
        });
        
        console.log(`✅ Successfully seeded ${seedRestaurants.length} restaurants and ${totalProductsSeeded} products.`);
    } else {
        console.log('ℹ️ Database already contains restaurants. Skipping seed.');
    }
};

module.exports = seedDatabase;