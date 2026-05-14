const express = require("express");
const router = express.Router();

const {
//   createOrder,
  placeCodOrder,
  verifyOrderOtp,trackOrderById
} = require("../controllers/orderController");
// router.post("/", createOrder);
router.post("/cod", placeCodOrder);
router.post("/verifyOrderOtp", verifyOrderOtp);
router.get("/track/:orderId", trackOrderById);
module.exports = router;
