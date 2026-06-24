const UserModel = require('../models/UserModel');
const RestaurantModel = require('../models/RestaurantModel');
const ProductModel = require('../models/ProductModel'); 

const seedRestaurants = require('./seedData');

const seedDatabase = async () => {
    try {
        // 1. Check if the admin user already exists using Mongoose
        let admin = await UserModel.findOne({ email: 'admin@wolt.com' });

        // 2. Create admin if not found
        if (!admin) {
            admin = await UserModel.create({
                name: 'Wolt Admin',
                email: 'admin@wolt.com',
                password: 'AdminPassword123', 
                phone: '0501234567',
                role: 'owner', 
                image: 'dummy_string', 
                lat: 32.0853, 
                lng: 34.7818
            });
            console.log('✅ Admin user created successfully (admin@wolt.com).');
        }

        // 3. Check if restaurants are already seeded
        const existingRestaurantsCount = await RestaurantModel.countDocuments();
        
        if (existingRestaurantsCount === 0) {
            let totalProductsSeeded = 0;

            // Iterate over each restaurant using for loop
            for (const restaurantData of seedRestaurants) {
                const { products, ...restOfRestaurantData } = restaurantData;
                
                // Prepare the restaurant object and attach the admin as the owner
                const dataToSave = {
                    ...restOfRestaurantData,
                    ownerId: admin._id // changed to _id of mongo 
                };

                // Save the restaurant and get the newly created object (which includes its generated ID)
                const newRestaurant = await RestaurantModel.create(dataToSave);

                // Now, securely iterate over the extracted products and save them in the ProductModel
                if (products && Array.isArray(products)) {
                    for (const product of products) {
                        await ProductModel.create({
                            ...product,
                            restaurantId: newRestaurant._id
                        });
                        totalProductsSeeded++;
                    }
                }
            }
            console.log(`✅ Successfully seeded ${seedRestaurants.length} restaurants and ${totalProductsSeeded} products.`);
        } else {
            console.log('ℹ️ Database already contains restaurants. Skipping seed.');
        }
    } catch (error) {
        console.error('❌ Error in seeder:', error);
    }
};

module.exports = seedDatabase;