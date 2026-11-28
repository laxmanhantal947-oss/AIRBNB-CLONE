const mongoose = require('mongoose');
const Listing = require('../models/listing.js');
const initData = require('./data.js');


main().then((res) => {
    console.log("connected successfull.");
}).catch((err) => {
    console.log("some error ocuured.");
})

async function main() {
         await mongoose.connect('mongodb://127.0.0.1/airbnb');
     } ;


const initDB = async () => {
    await Listing.deleteMany({});
    const listing =  initData.sampleListings.map((obj) => ({...obj , owner : '6ae89637af15978859ec2a0e'}));
    console.log(listing);
    await Listing.insertMany(listing);
}
initDB();