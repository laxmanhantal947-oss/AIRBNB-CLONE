const express = require('express') ;
const router = express.Router({ mergeParams: true });
const wrapAsync = require('../utils/wrapAsync.js');
const Listing = require('../models/listing.js');
const Review = require('../models/review.js');
const {listingShema,reviewSchema} = require('../views/schema.js');
const {isLoggedIn,validateReview,isAuthor} = require('../middleware.js');

const reviewControllers = require('../controllers/reviews.js');

router.post("/" ,isLoggedIn,validateReview,wrapAsync(reviewControllers.createReview));

router.delete(
  "/:reviewId",
   isLoggedIn,
   isAuthor,
  wrapAsync(reviewControllers.deleteReview));

module.exports = router ;