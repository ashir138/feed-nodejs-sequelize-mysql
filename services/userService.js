const {User, Profile} = require('../model')

async function createUser(data) {
    try{
        const user = await User.create(data);
        return user;
    }catch(err){
        throw err;
    }
}

async function createProfile(data) {
    try{
        const profile = await Profile.create(data);
        return profile;
    }catch(err){
        throw err;
    }

}

async function getProfileByUserId(userId) {
    try {
      const user = await User.findByPk(userId, {
        include: {
          model: Profile,
          as: 'profile'
        }
      });
  
      if (!user) {
        throw new Error('User not found');
      }
  
      if (!user.profile) {
        throw new Error('Profile not found for this user');
      }
  
      return user.profile;
    } catch (err) {
      throw err;
    }
  }

module.exports = {createUser, createProfile, getProfileByUserId};