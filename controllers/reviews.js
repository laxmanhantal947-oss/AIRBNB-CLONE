const Listing = require('../models/listing');
const Review = require('../models/review');


module.exports.createReview = async (req,res) => {
  let {id} = req.params ;
  let newReview = new Review(req.body.review) ;
  newReview.author = res.locals.currUser ;
  let listing = await Listing.findById(id) ;
  await newReview.save();
  listing.reviews.push(newReview) ;
  await listing.save();
  req.flash('success','Review added successfully.');
  res.redirect(`/listings/${id}`);
  };

  module.exports.deleteReview = async (req, res) => {
    let { id, reviewId } = req.params;
    await Review.findByIdAndDelete(reviewId);
    await Listing.findByIdAndUpdate(id, { $pull: { reviews: reviewId } });
    req.flash('success','Review deleted successfully.');
    res.redirect(`/listings/${id}`);
};