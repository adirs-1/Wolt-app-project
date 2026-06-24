const mongoose = require('mongoose');

// Define how a user looks in our database
const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true }, // Prevents two users from registering with the exact same email
    password: { type: String, required: true },
    phone: { type: String, required: true },
    image: { type: String, required: true }, // We save the Base64 image string here
    lat: { type: Number, required: true },
    lng: { type: Number, required: true },
    role: { type: String, enum: ['regular', 'owner'], default: 'regular' } // Only these two values are allowed
});

// Change _id to id so our frontend code doesn't break
userSchema.set('toJSON', {
    virtuals: true,
    versionKey: false,
    transform: function (doc, ret) {
        delete ret._id;
    }
});

module.exports = mongoose.model('User', userSchema);