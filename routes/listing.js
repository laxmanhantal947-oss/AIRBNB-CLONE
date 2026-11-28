const express = require('express') ;
const router = express.Router();
const wrapAsync = require('../utils/wrapAsync.js');
const ExpressError = require('../utils/expressError.js');
const {listingShema,reviewSchema} = require('../views/schema.js');
const Listing = require('../models/listing.js');
const {isLoggedIn,isOwner,validateListing} = require('../middleware.js');

const listingControllers = require('../controllers/listings.js');
const multer = require('multer');
const {cloudinary,storage} = require('../cloudConfig.js');



const upload = multer({ 
    storage: multer.memoryStorage(),
    limits: { fileSize: 25 * 1024 * 1024 } 
});


router
.route('/')
    .get(wrapAsync(listingControllers.index))
    .post(upload.single("listing[image][url]"),validateListing, wrapAsync(listingControllers.newListing));

router.get('/new',isLoggedIn,listingControllers.renderNewForm);

router.get(
    '/:id',
    wrapAsync(listingControllers.showListing));

router.route('/:id/edit')
.get(
    isLoggedIn,
    isOwner,
    wrapAsync(listingControllers.renderEditForm))
.patch(
    isLoggedIn,
    isOwner,
    (upload.single("listing[image]")),
     wrapAsync(listingControllers.edit));


router.delete(
    '/:id/delete',
    isLoggedIn,
    isOwner,
    wrapAsync(listingControllers.delete));

module.exports = router ;