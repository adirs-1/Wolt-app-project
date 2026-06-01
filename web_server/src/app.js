const express = require('express');
const app = express();
const port = 3000;

// Parse incoming JSON requests
app.use(express.json());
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
// ======================================================================

app.listen(port, () => {
    //console.log(`Web server listening on port ${port}`);
});

// Mount the deafult path to return JSON and not HTML
app.use((req, res) => res.status(404).json({ error: "Not found" }));
