const express = require("express");
const router = express.Router();
const aboutController = require("../controllers/aboutController");

// SKILLS (harus di atas /:id agar tidak bentrok)
router.get("/skills", aboutController.getSkills);
router.post("/skills", aboutController.addSkill);
router.delete("/skills/:id", aboutController.deleteSkill);
router.put("/skills/:id", aboutController.updateSkill);

// ABOUT
router.get("/", aboutController.getAbout);
router.put("/:id", aboutController.updateAbout);

module.exports = router;
