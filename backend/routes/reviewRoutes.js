const express = require("express");
const router = express.Router();
const { 
  createReview, 
  getReviews,
  getAllReviews
} = require("../controllers/reviewController");

router.post("/", createReview);
router.get("/", getAllReviews);

router.get("/:productId", getReviews);

module.exports = router;
