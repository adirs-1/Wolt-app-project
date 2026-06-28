const mongoose = require('mongoose');

// Define the structure for a single item inside an order
const orderItemSchema = new mongoose.Schema({
    productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
    name: { type: String, required: true },
    quantity: { type: Number, required: true, min: 1 },
    price: { type: Number, required: true }
}, { _id: false }); // We don't need a separate ID for each item inside the array

// Define how an order looks in our database
const orderSchema = new mongoose.Schema({
    // The user who made the order
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },

    // The restaurant they ordered from
    restaurantId: { type: mongoose.Schema.Types.ObjectId, ref: 'Restaurant', required: true },

    // List of items they ordered
    items: [orderItemSchema],
    // Total price of the order
    total: { type: Number, required: true },
    
    // Where to deliver
    deliveryLat: { type: Number, required: true },
    deliveryLng: { type: Number, required: true }
}, { timestamps: true });

// Change _id to id so our frontend code doesn't break
orderSchema.set('toJSON', {
    virtuals: true,
    versionKey: false,
    transform: function (doc, ret) {
        delete ret._id;
    }
});

module.exports = mongoose.model('Order', orderSchema);