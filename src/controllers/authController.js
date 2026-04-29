const { register, login } = require("../services/authService");

const setAuthCookie = (res, token) => {
  res.cookie("token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
};

const registerUser = async (req, res, next) => {
  try {
    const { name, email, password } = req.body || {};
    const { user, token } = await register({ name, email, password });
    setAuthCookie(res, token);

    return res.status(201).json({
      message: "Registration successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    return next(error);
  }
};

const loginUser = async (req, res, next) => {
  try {
    const { email, password } = req.body || {};
    const { user, token } = await login({ email, password });
    setAuthCookie(res, token);

    return res.status(200).json({
      message: "Login successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    return next(error);
  }
};

const logoutUser = (req, res) => {
  res.clearCookie("token");
  return res.status(200).json({ message: "Logged out successfully" });
};

const registerInfo = (req, res) => {
  return res.status(200).json({ message: "Use POST /register to create an account" });
};

const loginInfo = (req, res) => {
  return res.status(200).json({ message: "Use POST /login to authenticate" });
};

module.exports = {
  registerUser,
  loginUser,
  logoutUser,
  registerInfo,
  loginInfo,
};
