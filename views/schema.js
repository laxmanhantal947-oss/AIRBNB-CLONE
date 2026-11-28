const Joi = require('joi') ;

 module.exports.listingShema = Joi.object({
    title : Joi.string().required(),
    description : Joi.string().required(),
    image: Joi.object({
    filename: Joi.string()
      .default("defaultimage"),
    
    url: Joi.string()
      .trim()
      .empty("")
      .default("https://wallpapercave.com/wp/wp15397044.jpg")
  }).default(),
  price : Joi.number().required(),
  country : Joi.string().required(),
  location :  Joi.string().required(),
}).required();

module.exports.reviewSchema = Joi.object({
  review : Joi.object({
  comment : Joi.string().required(),
  rating : Joi.number().min(1).max(5).required(),
  }).required(),

}) ;

