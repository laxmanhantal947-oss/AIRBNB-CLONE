const Listing = require('./models/listing.js');
const Review = require('./models/review.js');
const {listingShema,reviewSchema} = require('./views/schema.js');
const ExpressError = require('./utils/expressError.js');

module.exports.isLoggedIn = (req,res,next) => {
      if (!req.isAuthenticated()) {
        req.session.redirectUrl = req.originalUrl ;
        req.flash('errMsg','you must logged in before create new listing.');
        return res.redirect('/login');
    } else {
        next();
    }
};

module.exports.saveRedirectUrl = (req,res,next) => {
         if(req.session.redirectUrl) {
            res.locals.redirectUrl = req.session.redirectUrl ;
         }
         next();
};

module.exports.isOwner = async(req,res,next) => {
    let {id} = req.params ;
    let listing = await Listing.findById(id) ;
    if (!(res.locals.currUser && res.locals.currUser._id.equals(listing.owner[0]._id))) {
        req.flash('errMsg','You are not the owner of this Listing.');
        return res.redirect(`/listings/${id}`);
    }
  
    next();

};

module.exports.validateListing = (req,res,next) => {
    let result = listingShema.validate(req.body.listing);
    if (result.error){
        let errMsg = result.error.details.map((el) => el.message).join(",");
        throw new ExpressError(400,errMsg);
    } else {
        next();
    }
};

module.exports.validateReview = (req,res,next) => {
    let result = reviewSchema.validate(req.body.listing);
    if (result.error){
        let errMsg = result.error.details.map((el) => el.message).join(",");
        throw new ExpressError(400,errMsg);
    } else {
        next();
    }
};

module.exports.isAuthor = async (req, res, next) => {
    let { id, reviewId } = req.params;

    let review = await Review.findById(reviewId);

    if (!review) {
        req.flash('errMsg', 'Review not found.');
        return res.redirect(`/listings/${id}`);
    }

    if (!res.locals.currUser ||
        !review.author.equals(res.locals.currUser._id)) {

        req.flash('errMsg', 'You are not the owner of this review.');
        return res.redirect(`/listings/${id}`);
    }

    next();
};
