const Listing = require('../models/listing');
const sharp = require('sharp');
const cloudinary = require('cloudinary').v2;
const streamifier = require('streamifier');
const mbxGeocoding = require('@mapbox/mapbox-sdk/services/geocoding');

const geocodingClient = mbxGeocoding({
    accessToken: process.env.MAP_TOKEN
});

module.exports.index = async (req,res)=> {
    const allList = await Listing.find();
    
    res.render('home.ejs',{allList})
};

module.exports.renderNewForm = (req,res) => {
    res.render('form.ejs');
};

module.exports.newListing = async (req, res) => {
    let newListing = new Listing(req.body.listing);
    newListing.owner = req.user._id;
    let location = req.body.listing.location ;
    const geoData = await geocodingClient
    .forwardGeocode({
        query: location,
        limit: 1
    })
    .send();

newListing.geometry = geoData.body.features[0].geometry ;
    if (req.file) {
        const compressedImageBuffer = await sharp(req.file.buffer)
            .resize({ width: 1920, withoutEnlargement: true }) 
            .jpeg({ quality: 80 }) 
            .toBuffer();
        const uploadResult = await new Promise((resolve, reject) => {
            const stream = cloudinary.uploader.upload_stream(
                { folder: "wanderlust" }, 
                (error, result) => {
                    if (result) {
                        resolve(result);
                    } else {
                        reject(error);
                    }
                }
            );
            streamifier.createReadStream(compressedImageBuffer).pipe(stream);
        });

        newListing.image = { 
            url: uploadResult.secure_url, 
            filename: uploadResult.public_id 
        };
    }

    await newListing.save();
    req.flash('success', 'New listing added successfully.');
    res.redirect('/listings');
};

module.exports.showListing = async (req,res) => {
    let {id} = req.params ;
    let list = await Listing.findById(id).populate({
            path: "reviews",
            populate: {
                path: "author",
                select: "username"
            }
        }).populate("owner");
    if(list) {
      res.render('show.ejs',{list});
    } else {
         req.flash('errMsg','Listing not found.');
         res.redirect('/listings');
    }
};

module.exports.renderEditForm = async (req,res)=> {
    let {id} = req.params ;
    let list = await Listing.findById(id);
    if (list) {
        let originalImageUrl = list.image.url ;
        list.image.url = originalImageUrl.replace('/upload','/upload/h_300,w_250')
    res.render('edit.ejs',{list,originalImageUrl});
    } else {
         req.flash('errMsg','Listing not found.');
         res.redirect('/listings');
    }
};

module.exports.edit = async (req, res) => {
    let { id } = req.params;
    
    let listing = await Listing.findByIdAndUpdate(id, { ...req.body.listing });
    if (typeof req.file !== "undefined") {
        const compressedImageBuffer = await sharp(req.file.buffer)
            .resize({ width: 1920, withoutEnlargement: true }) 
            .jpeg({ quality: 80 }) 
            .toBuffer();

        // Stream the compressed image to Cloudinary
        const uploadResult = await new Promise((resolve, reject) => {
            const stream = cloudinary.uploader.upload_stream(
                { folder: "wanderlust" }, 
                (error, result) => {
                    if (result) {
                        resolve(result);
                    } else {
                        reject(error);
                    }
                }
            );
            streamifier.createReadStream(compressedImageBuffer).pipe(stream);
        });

        // Overwrite the old image data with the new one
        listing.image = { 
            url: uploadResult.secure_url, 
            filename: uploadResult.public_id 
        };
        
        // Save the document with the new image attached
        await listing.save();
    }

    req.flash('success', 'Listing updated successfully.');
    res.redirect(`/listings/${id}`);
};

module.exports.delete = async (req,res)=>{
    let {id} = req.params ;
    await Listing.findByIdAndDelete(id);
    req.flash('success','Listing deleted successfully.');
    res.redirect(`/listings`);
};