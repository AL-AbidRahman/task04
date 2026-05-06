const logout = (req, res) => {
  return res.status(200).json({
    success: true,
    message: "Logged out successfully. Please delete your token on the client side.",
  });
};

module.exports = logout;
