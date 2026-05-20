const express =
    require("express");

const router =
    express.Router();

const auth =
    require("../middleware/auth");

const {

  registerAdmin,

  loginWithPassword,

  sendOtp,

  verifyOtp,

  getMe,

  updateProfile,

} =
require(
  "../controllers/authController"
);


// =====================================
// REGISTER HOSPITAL ADMIN
// =====================================

router.post(

  "/register-admin",

  registerAdmin
);


// =====================================
// LOGIN PASSWORD
// =====================================

router.post(

  "/login-password",

  loginWithPassword
);


// =====================================
// SEND OTP
// =====================================

router.post(

  "/send-otp",

  sendOtp
);


// =====================================
// VERIFY OTP
// =====================================

router.post(

  "/verify-otp",

  verifyOtp
);


// =====================================
// GET CURRENT USER
// =====================================

router.get(

  "/me",

  auth,

  getMe
);


// =====================================
// UPDATE PROFILE
// =====================================

router.put(

  "/profile",

  auth,

  updateProfile
);


module.exports =
    router;