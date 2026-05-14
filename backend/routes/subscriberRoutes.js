const express = require("express");
const router = express.Router();
const { subscribe,unsubscribe } = require("../controllers/subscriberController");

router.post("/", subscribe);
router.get("/unsubscribe/:token", unsubscribe);

module.exports = router;
