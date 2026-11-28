const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const Review = require('./review');
const User = require('./user');

const listingSchema = new Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
    },
   image: {
        filename: {
            type: String,
            default: "defaultimage"
        },
        url: {
            type: String,
            default: "https://wallpapercave.com/wp/wp15397044.jpg",
            set: (v) => (typeof v === 'string' && v.trim() === "") ? "https://wallpapercave.com/wp/wp15397044.jpg" : v
        }
    },
    price: {
        type: Number
    },
    location: {
        type: String
    },
    country: {
        type: String
    },
    reviews : 
       [{
        type : Schema.Types.ObjectId,
        ref : "Review",
       }
       ] ,
    owner : [
        {
            type : Schema.Types.ObjectId,
            ref:"User"
        }
    ],

    geometry: {
    type: { type: String, enum: ['Point'], required: true },
    coordinates: { type: [Number], required: true }
  }
}); 



const Listing = mongoose.model("Listing", listingSchema);
module.exports = Listing;
