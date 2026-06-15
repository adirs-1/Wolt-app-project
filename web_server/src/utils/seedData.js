/**
 * @file seedData.js
 * @description Contains the initial seed data for the application.
 * It exports an array of restaurant objects, each containing a nested array of products.
 */

const seedRestaurants = [
    // ------------------- Category: Pizza -------------------
    {
        name: "Napoli Rustica",
        category: "Pizza",
        description: "Authentic Neapolitan wood-fired pizzas.",
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&auto=format&fit=crop",
        lat: 32.0853, // Tel Aviv Center
        lng: 34.7818,
        promoted: true,
        products: [
            { name: "Margherita", price: 55, description: "Classic tomato sauce, fresh mozzarella, and basil.", image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500&auto=format&fit=crop" },
            { name: "Pepperoni", price: 65, description: "Tomato sauce, mozzarella, and spicy pepperoni.", image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=500&auto=format&fit=crop" },
            { name: "Truffle Mushroom", price: 72, description: "White base, wild mushrooms, and truffle oil.", image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&auto=format&fit=crop" },
            // FIXED IMAGE 1 (Garlic Bread - no longer a woman!)
            { name: "Garlic Bread", price: 28, description: "Freshly baked dough with garlic and olive oil.", image: "https://images.unsplash.com/photo-1619535860434-ba1d8fa12536?w=500&auto=format&fit=crop" },
            { name: "Tiramisu", price: 35, description: "Classic Italian coffee-flavored dessert.", image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=500&auto=format&fit=crop" }
        ]
    },
    {
        name: "Brooklyn Slice",
        category: "Pizza",
        description: "New York style huge slices.",
        image: "https://images.unsplash.com/photo-1590947132387-155cc02f3212?w=600&auto=format&fit=crop",
        lat: 32.0733, // Tel Aviv
        lng: 34.7700,
        products: [
            { name: "Cheese Slice", price: 20, description: "Huge slice with a blend of cheeses.", image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&auto=format&fit=crop" },
            { name: "Spicy Meatball", price: 68, description: "Meatballs, jalapeños, and hot honey.", image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=500&auto=format&fit=crop" },
            { name: "Vegan Supreme", price: 65, description: "Vegan cheese, bell peppers, and onions.", image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500&auto=format&fit=crop" },
            { name: "Caesar Salad", price: 42, description: "Crisp romaine, croutons, and parmesan.", image: "https://images.unsplash.com/photo-1550304943-4f24f54ddde9?w=500&auto=format&fit=crop" },
            { name: "Cheesecake", price: 38, description: "Rich New York style cheesecake.", image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=500&auto=format&fit=crop" }
        ]
    },

    // ------------------- Category: Sushi -------------------
    {
        name: "Tokyo Drift Sushi",
        category: "Sushi",
        description: "Premium fish and creative rolls.",
        image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=600&auto=format&fit=crop",
        lat: 32.1093, // Ramat Aviv
        lng: 34.8030,
        promoted: true,
        products: [
            { name: "Salmon Avocado Roll", price: 45, description: "Fresh salmon and avocado inside-out.", image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=500&auto=format&fit=crop" },
            { name: "Spicy Tuna Crunch", price: 48, description: "Tuna, spicy mayo, topped with crispy panko.", image: "https://images.unsplash.com/photo-1553621042-f6e147245754?w=500&auto=format&fit=crop" },
            // FIXED IMAGE 2 (Nigiri Platter)
            { name: "Nigiri Platter", price: 85, description: "Chef's selection of 6 premium nigiri.", image: "https://images.unsplash.com/photo-1583623025817-d180a2221d0a?w=500&auto=format&fit=crop" },
            { name: "Edamame", price: 22, description: "Steamed soybeans with sea salt.", image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500&auto=format&fit=crop" },
            // FIXED IMAGE 2 (Mochi)
            { name: "Mochi Ice Cream", price: 25, description: "Japanese sweet rice dough filled with ice cream.", image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=500&auto=format&fit=crop" }
        ]
    },
    {
        name: "Zen Garden Asian",
        category: "Sushi",
        description: "Traditional sushi and hot Asian dishes.",
        image: "https://images.unsplash.com/photo-1553621042-f6e147245754?w=600&auto=format&fit=crop",
        lat: 32.8191, // Haifa
        lng: 34.9983,
        products: [
            { name: "Dragon Roll", price: 55, description: "Eel, cucumber, topped with avocado.", image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=500&auto=format&fit=crop" },
            // FIXED IMAGE 3 (Rainbow Roll)
            { name: "Rainbow Roll", price: 58, description: "Crab mix topped with assorted sashimi.", image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=500&auto=format&fit=crop" },
            { name: "Miso Soup", price: 18, description: "Traditional tofu and seaweed soup.", image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=500&auto=format&fit=crop" },
            { name: "Vegetarian Roll", price: 38, description: "Avocado, cucumber, and carrot.", image: "https://images.unsplash.com/photo-1553621042-f6e147245754?w=500&auto=format&fit=crop" },
            { name: "Matcha Cheesecake", price: 35, description: "Green tea infused cheesecake.", image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=500&auto=format&fit=crop" }
        ]
    },

    // ------------------- Category: Burgers -------------------
    {
        name: "Smash & Grab",
        category: "Burgers",
        description: "Double smashed patties with crispy edges.",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&auto=format&fit=crop",
        lat: 31.7683, // Jerusalem
        lng: 35.2137,
        products: [
            { name: "Classic Smash", price: 48, description: "Double beef patty, cheddar, pickles, and secret sauce.", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&auto=format&fit=crop" },
            // FIXED IMAGE 4 (Bacon BBQ Burger)
            { name: "Bacon BBQ Burger", price: 58, description: "Smoked lamb bacon, onion rings, and BBQ sauce.", image: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=500&auto=format&fit=crop" },
            // FIXED IMAGE 4 (French Fries)
            { name: "French Fries", price: 18, description: "Crispy golden fries with sea salt.", image: "https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?w=500&auto=format&fit=crop" },
            { name: "Onion Rings", price: 24, description: "Beer-battered crispy onion rings.", image: "https://images.unsplash.com/photo-1639024471283-03518883512d?w=500&auto=format&fit=crop" },
            { name: "Vanilla Milkshake", price: 28, description: "Thick vanilla bean shake.", image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=500&auto=format&fit=crop" }
        ]
    },
    {
        name: "Vegan Patty Co.",
        category: "Vegan", // FIXED CATEGORY 5 (Burgers -> Vegan)
        description: "100% Plant-based gourmet burgers.",
        image: "https://images.unsplash.com/photo-1520072959219-c595dc870360?w=600&auto=format&fit=crop",
        lat: 32.0645, // Florentin, TLV
        lng: 34.7705,
        products: [
            { name: "Beyond Burger", price: 55, description: "Plant-based patty that tastes like real beef.", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&auto=format&fit=crop" },
            // FIXED IMAGE 5 (Crispy Mushroom)
            { name: "Crispy Mushroom", price: 48, description: "Deep-fried portobello mushroom burger.", image: "https://images.unsplash.com/photo-1625938146369-adc83368bda7?w=500&auto=format&fit=crop" },
            // FIXED IMAGE 5 (Sweet Potato Fries)
            { name: "Sweet Potato Fries", price: 25, description: "Crispy sweet potato sticks.", image: "https://images.unsplash.com/photo-1585109649139-366815a0d713?w=500&auto=format&fit=crop" },
            { name: "Vegan Coleslaw", price: 15, description: "Cabbage and carrots in vegan mayo.", image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500&auto=format&fit=crop" },
            { name: "Oreo Shake", price: 30, description: "Vegan ice cream blended with Oreos.", image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=500&auto=format&fit=crop" }
        ]
    },

    // ------------------- Category: Salads -------------------
    {
        name: "Fresh Greens",
        category: "Salads",
        description: "Locally sourced organic salads.",
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&auto=format&fit=crop",
        lat: 32.0104, // Holon
        lng: 34.7758,
        products: [
            { name: "Quinoa Health", price: 45, description: "Quinoa, kale, cranberries, and walnuts.", image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500&auto=format&fit=crop" },
            { name: "Chicken Caesar", price: 52, description: "Grilled chicken breast over fresh romaine.", image: "https://images.unsplash.com/photo-1550304943-4f24f54ddde9?w=500&auto=format&fit=crop" },
            { name: "Greek Salad", price: 42, description: "Feta, olives, tomatoes, and cucumbers.", image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=500&auto=format&fit=crop" },
            { name: "Green Detox Juice", price: 22, description: "Cold-pressed apple, celery, and spinach.", image: "https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=500&auto=format&fit=crop" },
            // FIXED IMAGE 6 (Fruit Bowl)
            { name: "Fruit Bowl", price: 30, description: "Seasonal fresh fruits with honey.", image: "https://images.unsplash.com/photo-1519999482648-25049ddd37b1?w=500&auto=format&fit=crop" }
        ]
    },
    {
        name: "Bowl Me Over",
        category: "Salads",
        description: "Healthy and filling grain bowls.",
        image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=600&auto=format&fit=crop",
        lat: 31.9616, // Rishon LeZion
        lng: 34.8021,
        products: [
            { name: "Salmon Poke Bowl", price: 65, description: "Rice, fresh salmon, edamame, and mango.", image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&auto=format&fit=crop" },
            { name: "Tofu Power Bowl", price: 55, description: "Brown rice, crispy tofu, and roasted veggies.", image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500&auto=format&fit=crop" },
            { name: "Roasted Cauliflower", price: 35, description: "Oven-roasted with tahini.", image: "https://images.unsplash.com/photo-1550304943-4f24f54ddde9?w=500&auto=format&fit=crop" },
            { name: "Iced Tea", price: 15, description: "Unsweetened refreshing peach tea.", image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=500&auto=format&fit=crop" },
            // FIXED IMAGE 7 (Chia Pudding)
            { name: "Chia Pudding", price: 28, description: "Chia seeds in almond milk with berries.", image: "https://images.unsplash.com/photo-1556881286-fc6915169721?w=500&auto=format&fit=crop" }
        ]
    },

    // ------------------- Category: Asian -------------------
    {
        name: "Wok Star",
        category: "Asian",
        description: "Sizzling stir-fries and noodles.",
        image: "https://images.unsplash.com/photo-1564834724105-918b73d1b9e0?w=600&auto=format&fit=crop",
        lat: 32.1663, // Herzliya
        lng: 34.8432,
        products: [
            { name: "Pad Thai", price: 58, description: "Rice noodles, egg, peanuts, and tamarind sauce.", image: "https://images.unsplash.com/photo-1559314809-0d155014e29e?w=500&auto=format&fit=crop" },
            { name: "Orange Chicken", price: 62, description: "Crispy chicken tossed in sweet orange glaze.", image: "https://images.unsplash.com/photo-1564834724105-918b73d1b9e0?w=500&auto=format&fit=crop" },
            { name: "Vegetable Spring Rolls", price: 28, description: "3 crispy rolls with sweet chili dip.", image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=500&auto=format&fit=crop" },
            { name: "Steamed Rice", price: 12, description: "Plain jasmine rice.", image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500&auto=format&fit=crop" },
            { name: "Fried Banana", price: 32, description: "Crispy banana with coconut caramel.", image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=500&auto=format&fit=crop" }
        ]
    },
    {
        name: "Seoul Kitchen",
        category: "Asian",
        description: "Authentic Korean street food.",
        image: "https://images.unsplash.com/photo-1580651315530-69c8e0026377?w=600&auto=format&fit=crop",
        lat: 32.0853, // Tel Aviv Center
        lng: 34.7818,
        promoted: true,
        products: [
            { name: "Bibimbap", price: 65, description: "Rice topped with veggies, beef, and egg.", image: "https://images.unsplash.com/photo-1580651315530-69c8e0026377?w=500&auto=format&fit=crop" },
            { name: "Korean Fried Chicken", price: 55, description: "Sticky, spicy, and sweet crispy chicken.", image: "https://images.unsplash.com/photo-1564834724105-918b73d1b9e0?w=500&auto=format&fit=crop" },
            { name: "Kimchi", price: 18, description: "Traditional spicy fermented cabbage.", image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=500&auto=format&fit=crop" },
            { name: "Tteokbokki", price: 45, description: "Spicy rice cakes.", image: "https://images.unsplash.com/photo-1559314809-0d155014e29e?w=500&auto=format&fit=crop" },
            // FIXED IMAGE 8 (Bingsu)
            { name: "Bingsu", price: 38, description: "Korean shaved ice dessert.", image: "https://images.unsplash.com/photo-1553452118-621e1f860f43?w=500&auto=format&fit=crop" }
        ]
    },

    // ------------------- Category: Desserts -------------------
    {
        name: "Sugar Rush",
        category: "Desserts",
        description: "Decadent cakes and sweet pastries.",
        image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=600&auto=format&fit=crop",
        lat: 32.0592, // Neve Tzedek, TLV
        lng: 34.7634,
        products: [
            { name: "Chocolate Lava Cake", price: 45, description: "Warm cake with a gooey chocolate center.", image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=500&auto=format&fit=crop" },
            { name: "Macaron Box", price: 60, description: "6 assorted French macarons.", image: "https://images.unsplash.com/photo-1569864358642-9d1684040f43?w=500&auto=format&fit=crop" },
            { name: "Lemon Tart", price: 38, description: "Zesty lemon curd in a buttery crust.", image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=500&auto=format&fit=crop" },
            { name: "Cappuccino", price: 16, description: "Freshly brewed espresso with steamed milk.", image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=500&auto=format&fit=crop" },
            { name: "Pancakes", price: 42, description: "Fluffy pancakes with maple syrup.", image: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=500&auto=format&fit=crop" }
        ]
    },
    {
        name: "Gelato Dream",
        category: "Desserts",
        description: "Authentic Italian style ice cream.",
        image: "https://images.unsplash.com/photo-1557142046-c704a3adf364?w=600&auto=format&fit=crop",
        lat: 34.8878, // Beer Sheva (Lat/Lng approximated for spread)
        lng: 31.2530,
        products: [
            // FIXED IMAGE 9 (Pistachio Gelato)
            { name: "Pistachio Gelato (1 Pint)", price: 48, description: "Made with real Sicilian pistachios.", image: "https://images.unsplash.com/photo-1570197781417-0a8237580532?w=500&auto=format&fit=crop" },
            { name: "Dark Chocolate Gelato", price: 48, description: "Rich 70% dark chocolate.", image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=500&auto=format&fit=crop" },
            { name: "Waffle Cone", price: 8, description: "Handmade crispy waffle cone.", image: "https://images.unsplash.com/photo-1553177595-4de2bb0842b9?w=500&auto=format&fit=crop" },
            { name: "Strawberry Sorbet", price: 45, description: "Vegan and refreshing.", image: "https://images.unsplash.com/photo-1563805042-7684c8a9e9cb?w=500&auto=format&fit=crop" },
            { name: "Milkshake", price: 32, description: "Choose any flavor for your shake.", image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=500&auto=format&fit=crop" }
        ]
    },

    // ------------------- Category: Mexican -------------------
    {
        name: "El Loco Taco",
        category: "Mexican",
        description: "Street-style tacos and margaritas.",
        image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=600&auto=format&fit=crop",
        lat: 32.0722, // Dizengoff, TLV
        lng: 34.7735,
        products: [
            { name: "Carne Asada Tacos", price: 48, description: "3 beef tacos with onions and cilantro.", image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=500&auto=format&fit=crop" },
            { name: "Chicken Burrito", price: 55, description: "Rice, beans, chicken, and guacamole packed tight.", image: "https://images.unsplash.com/photo-1584286595398-a59f21d313f5?w=500&auto=format&fit=crop" },
            { name: "Nachos Supreme", price: 42, description: "Tortilla chips loaded with cheese and jalapeños.", image: "https://images.unsplash.com/photo-1513442542250-854d436a73f2?w=500&auto=format&fit=crop" },
            { name: "Guacamole & Chips", price: 35, description: "Freshly mashed avocados.", image: "https://images.unsplash.com/photo-1513442542250-854d436a73f2?w=500&auto=format&fit=crop" },
            { name: "Churros", price: 28, description: "Cinnamon sugar dough sticks with chocolate.", image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=500&auto=format&fit=crop" }
        ]
    },
    {
        name: "Burrito Boys",
        category: "Mexican",
        description: "Massive burritos built your way.",
        image: "https://images.unsplash.com/photo-1629793980446-192d630f0dbe?w=600&auto=format&fit=crop",
        lat: 32.0830, // Ibn Gabirol, TLV
        lng: 34.7800,
        products: [
            { name: "Spicy Beef Burrito", price: 58, description: "Ground beef, hot salsa, and beans.", image: "https://images.unsplash.com/photo-1731090389603-d63060ee08a6?w=600&auto=format&fit=crop" },
            { name: "Veggie Fajita Bowl", price: 52, description: "Peppers, onions, rice, and sour cream.", image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&auto=format&fit=crop" },
            { name: "Quesadilla", price: 45, description: "Melted cheese in a grilled flour tortilla.", image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=500&auto=format&fit=crop" },
            { name: "Salsa Verde", price: 10, description: "Side of tangy green salsa.", image: "https://images.unsplash.com/photo-1513442542250-854d436a73f2?w=500&auto=format&fit=crop" },
            { name: "Margarita To-Go", price: 40, description: "Classic lime margarita (18+).", image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=500&auto=format&fit=crop" }
        ]
    },

    // ------------------- Category: Italian -------------------
    {
        name: "Pasta La Vista",
        category: "Italian",
        description: "Handmade pasta crafted daily.",
        image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=600&auto=format&fit=crop",
        lat: 32.0792, // Rothschild Blvd
        lng: 34.7738,
        promoted: true,
        products: [
            { name: "Spaghetti Carbonara", price: 68, description: "Pancetta, egg yolk, and pecorino cheese.", image: "https://images.unsplash.com/photo-1612874742237-6526221588e3?w=500&auto=format&fit=crop" },
            { name: "Fettuccine Alfredo", price: 65, description: "Rich cream and parmesan sauce.", image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=500&auto=format&fit=crop" },
            { name: "Caprese Salad", price: 48, description: "Fresh mozzarella, tomatoes, and basil.", image: "https://images.unsplash.com/photo-1529312266912-b33cfce2eefd?w=500&auto=format&fit=crop" },
            // FIXED IMAGE 10 (Focaccia - no longer a woman!)
            { name: "Focaccia", price: 24, description: "Warm Italian flatbread with rosemary.", image: "https://images.unsplash.com/photo-1529312266912-b33cfce2eefd?w=500&auto=format&fit=crop" },
            { name: "Panna Cotta", price: 35, description: "Creamy vanilla dessert with berry sauce.", image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=500&auto=format&fit=crop" }
        ]
    }
];

// Export the array so it can be used by the server initialization logic
module.exports = seedRestaurants;