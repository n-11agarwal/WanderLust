const express = require("express");
const router = express.Router({mergeParams: true });
const WrapAsync = require("../utils/WrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");
const Review = require("../models/review.js");
const Listing = require("../models/listing.js"); 
const {validateReview, isLoggedIn, isReviewAuthor} = require("../middleware.js");
const ReviewController = require("../controllers/review.js");
//REVIEWS
//POST Review ROUTE
router.post("/", isLoggedIn, validateReview, WrapAsync(ReviewController.CreateReview));

//Delete Review Route
router.delete(
    "/:reviewId",
    isLoggedIn,
    isReviewAuthor, 
    WrapAsync(ReviewController.DeleteReview));

   module.exports = router;