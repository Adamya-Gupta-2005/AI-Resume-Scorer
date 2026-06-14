const express = require("express");
const router = express.Router();
const resumeController = require('../controllers/resume')
const {upload} = require('../utils/multer')

router.post('/addResume',upload.single('resume'),resumeController.addResume)
router.get('/get/:user',resumeController.getAllResumeForUser);
router.get('/get',resumeController.getAllResumeForAdmin);

module.exports = router;