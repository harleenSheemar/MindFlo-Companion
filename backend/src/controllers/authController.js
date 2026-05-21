const User = require('../models/User');
const generateToken = require('../utils/generateToken');

const buildAnonymousIdentity = () => {
  const randomSuffix = Math.random().toString(36).substring(2, 10);
  const stamp = Date.now();
  return {
    name: `Anonymous_${randomSuffix}`,
    email: `anonymous_${randomSuffix}_${stamp}@mindflo.local`
  };
};

exports.generateAnonymousToken = async (req, res) => {
  try {
    const identity = buildAnonymousIdentity();

    let user;
    try {
      user = await User.create({
        name: identity.name,
        email: identity.email,
        isAnonymous: true,
        role: 'user'
      });
    } catch (createErr) {
      if (createErr?.code === 11000) {
        const retryIdentity = buildAnonymousIdentity();
        user = await User.create({
          name: retryIdentity.name,
          email: retryIdentity.email,
          isAnonymous: true,
          role: 'user'
        });
      } else {
        throw createErr;
      }
    }

    if (user) {
      res.status(201).json({
        success: true,
        user: {
          _id: user._id,
          name: user.name,
          isAnonymous: user.isAnonymous,
          role: user.role
        },
        token: generateToken(user._id)
      });
    } else {
      res.status(400).json({
        success: false,
        message: 'Invalid user data'
      });
    }
  } catch (error) {
    const isDuplicate = error?.code === 11000;
    res.status(500).json({
      success: false,
      message: isDuplicate ? 'Could not create a unique session. Please try again.' : 'Server Error',
      error: error.message
    });
  }
};


exports.getUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    if (user) {
      res.json({
        success: true,
        user: {
          _id: user._id,
          name: user.name,
          email: user.email,
          phone: user.phone,
          profilePicture: user.profilePicture,
          address: user.address,
          role: user.role
        }
      });
    } else {
      res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message
    });
  }
};


exports.updateUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    user.name = req.body.name || user.name;
    user.email = req.body.email || user.email;
    user.phone = req.body.phone || user.phone;
    user.profilePicture = req.body.profilePicture ?? user.profilePicture;
    
    if (req.body.address) {
      user.address = {
        ...user.address,
        ...req.body.address
      };
    }

    if (req.body.password) {
      user.password = req.body.password;
    }

    const updatedUser = await user.save();

    res.json({
      success: true,
      user: {
        _id: updatedUser._id,
        name: updatedUser.name,
        email: updatedUser.email,
        phone: updatedUser.phone,
        profilePicture: updatedUser.profilePicture,
        address: updatedUser.address,
        role: updatedUser.role
      },
      token: generateToken(updatedUser._id)
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message
    });
  }
};