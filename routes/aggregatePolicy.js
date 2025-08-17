const express = require("express");
const router = express.Router();
const {
  aggregatePolicy,
} = require("./../controllers/aggregatePolicyControllers");

router.get("/aggregatePolicyData", aggregatePolicy);

module.exports = router;
