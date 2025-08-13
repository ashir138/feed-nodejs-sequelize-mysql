const { createUser, createProfile, getProfileByUserId} = require('../services/userService');

async function createUserController(req, res) {
  try {
    const user = await createUser(req.body);
    res.status(201).json({
      message: 'User created successfully',
      data: user
    });
  } catch (error) {
    res.status(400).json({
      message: 'Error creating user',
      error: error.message
    });
  }
}

async function createprofile(req,res) {
  try {
    const user = await createProfile(req.body);
    res.status(201).json({
      message: 'User Profile created successfully',
      data: user
    });
  } catch (error) {
    res.status(400).json({
      message: 'Error creating user profile',
      error: error.message
    });
  }
  
}

async function getProfileController(req, res) {
  try {
    const { id } = req.params;
    const profile = await getProfileByUserId(id);

    res.status(200).json({
      message: 'Profile fetched successfully',
      data: profile
    });
  } catch (error) {
    res.status(404).json({
      message: 'Error fetching profile',
      error: error.message
    });
  }
}




module.exports = { createUserController, createprofile, getProfileController};
