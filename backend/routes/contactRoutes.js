const express = require("express");
const router = express.Router();
const contactController = require("../controllers/contactController");

router.get("/", contactController.getMessages);
router.get("/info", contactController.getContactInfo);
router.post("/", contactController.sendContact);
router.put("/info/1", contactController.updateContactInfo);
router.delete("/:id", contactController.deleteMessage);

module.exports = router;
