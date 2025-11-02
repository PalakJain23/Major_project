const express = require("express");
const router = express.Router();
const User = require("../models/user");
const passport = require("passport");
const wrapAsync = require("../utils/wrapAsync");
const { saveRedirectUrl } = require("../middlewares.js");
const userController = require("../controllers/user.js");

// Signup form
router.route("/signup")
.get(userController.renderSignup)
.post(wrapAsync(userController.signup));


// Login form
router.route("/login")
.get( userController.renderLoginForm)
.post(
  saveRedirectUrl,
  passport.authenticate("local", {
    failureRedirect: "/login",
    failureFlash: true,
  }),
  userController.loginForm // ✅ matches your controller
);

// Logout route
router.get("/logout", userController.deleteForm); // ✅ matches your controller

module.exports = router;
