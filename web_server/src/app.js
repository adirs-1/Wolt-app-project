const express = require('express');
const cors = require('cors');
const path    = require('path');
const mongoose = require('mongoose');
const app     = express();
const port    = 3001;
const seedDatabase = require('./utils/seeder'); // Import the database seeder utility
// Serve the compiled React app from frontend/build.
// Must come BEFORE express.json() and all API routes so the root path
// returns index.html instead of hitting the 404 handler.
const buildPath = path.join(__dirname, '../../frontend/build');
app.use(express.static(buildPath));

// This allows communication between React (3000) and Server (5000)
app.use(cors());

// Parse incoming JSON requests
// Increased payload limit to 10MB to allow Base64 image uploads
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));

// ======= MongoDB Connection =======
const mongoURI = process.env.MONGO_URI || 'mongodb://localhost:27017/woltDB';
mongoose.connect(mongoURI)
    .then(() => console.log('Connected to MongoDB via Mongoose'))
    .catch((err) => console.error('MongoDB connection error:', err));


// ================================ User ================================
// Import user router file
const userRoutes = require('./routes/UserRoutes');
// We tell the web server that: each request that starts with: '/api/users' are routed to the file: userRoutes.js 
app.use('/api/users', userRoutes);


// ================================ Token ===============================
// Import token router file
const tokenRoutes = require('./routes/TokenRoutes');
// We tell the web server that: each request that starts with: '/api/tokens' are routed to the file: TokenRoutes.js 
app.use('/api/tokens', tokenRoutes);


// ============================== Restaurant ============================
// Import the restaurant router file
const restaurantRoutes = require('./routes/RestaurantRoutes');

// We tell the web server that: each request that starts with: '/api/restaurants' are routed to the file: RestaurantRoutes.js
app.use('/api/restaurants', restaurantRoutes);


// ============================== Order =================================
// Import the orders router
const orderRoutes = require('./routes/OrderRoutes');

// Mount the router at the specific base path
app.use('/api/orders', orderRoutes);


// ============================== Search =================================
// Import the search router
const searchRoutes = require('./routes/SearchRoutes');
// Mount the search router at the specific base path
app.use('/api/search', searchRoutes);


// Run the database seeder to populate admin and restaurants
seedDatabase();

app.listen(port, () => {
    //console.log(`Web server listening on port ${port}`);
});

// Catch-all: return index.html for any non-API path so React Router works.
// This must be the LAST route.
app.get('*', (req, res) => {
    res.sendFile(path.join(buildPath, 'index.html'));
});
