const express = require("express");
const router = express.Router();
const { userSearchByName } = require("./../controllers/searchControllers");

router.get("/UserSearch", userSearchByName);

module.exports = router;
