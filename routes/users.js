const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController')

router.post('/create-user', userController.createUserController);
router.post('/create-profile', userController.createprofile);
router.get('/:id/profile', userController.getProfileController);
module.exports = router;
