const mongoose = require('mongoose');

// Define how a restaurant looks in our database
const restaurantSchema = new mongoose.Schema({
    name: { type: String, required: true },
    description: { type: String },
    category: { type: String, required: true },
    image: { type: String }, // We save the Base64 image string here
    lat: { type: Number },
    lng: { type: Number },
    promoted: { type: Boolean, default: false },

    
    // Link this restaurant to the owner (User) who created it
    ownerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
});

// Change _id to id so our frontend code doesn't break
restaurantSchema.set('toJSON', {
    virtuals: true,
    versionKey: false,
    transform: function (doc, ret) {
        delete ret._id;
    }
});

module.exports = mongoose.model('Restaurant', restaurantSchema);