const express = require("express");
const router = express.Router();
const settingsController = require("../controllers/settingsController");

router.get("/test", settingsController.test);
router.get("/settings", settingsController.getSettings);

module.exports = router;
