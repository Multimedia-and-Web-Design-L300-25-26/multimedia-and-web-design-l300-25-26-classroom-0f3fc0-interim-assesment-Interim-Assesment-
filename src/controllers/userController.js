const getProfile = async (req, res, next) => {
  try {
    return res.status(200).json({
      message: "Profile fetched successfully",
      user: {
        id: req.user._id,
        name: req.user.name,
        email: req.user.email,
        createdAt: req.user.createdAt,
      },
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = { getProfile };
