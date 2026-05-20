const User =
    require("../models/User");

const Hospital =
    require("../models/Hospital");

const OtpLog =
    require("../models/OtpLog");

const jwt =
    require("jsonwebtoken");


// =====================================
// GENERATE JWT
// =====================================

const generateToken = (user) => {

  return jwt.sign({

      userId:
        user._id,

      role:
        user.role,

      hospitalId:
        user.hospitalId || null,

    },

    process.env.JWT_SECRET,

    {

      expiresIn: "7d",
    }
  );
};


// =====================================
// REGISTER HOSPITAL ADMIN
// =====================================

exports.registerAdmin =
async (req, res) => {

  try {

    const {

      fullName,

      email,

      password,

      hospitalName,

      mobileNumber,

    } = req.body;

    const existingUser =
      await User.findOne({
        email,
      });

    if (existingUser) {

      return res.status(400).json({

        success: false,

        msg:
          "User already exists",
      });
    }

    const hospital =
      await Hospital.create({

        name:
          hospitalName,

        city:
          "Pending",

        country:
          "India",

        approvalStatus:
          "pending",
      });

    const user =
      await User.create({

        fullName,

        email,

        password,

        mobileNumber,

        role:
          "hospital_admin",

        hospitalId:
          hospital._id,
      });

    const token =
      generateToken(user);

    res.status(201).json({

      success: true,

      token,

      role:
        user.role,
    });

  } catch (err) {

    console.error(err);

    res.status(500).json({

      success: false,

      msg:
        "Server Error",
    });
  }
};


// =====================================
// SUPER ADMIN LOGIN
// =====================================

exports.superAdminLogin =
async (req, res) => {

  try {

    const {

      email,

      password,

    } = req.body;

    const user =
      await User.findOne({

        email,

        role:
          "super_admin",
      });

    if (!user) {

      return res.status(401).json({

        success: false,

        msg:
          "Invalid credentials",
      });
    }

    const isMatch =
      await user.matchPassword(
        password
      );

    if (!isMatch) {

      return res.status(401).json({

        success: false,

        msg:
          "Invalid credentials",
      });
    }

    const token =
      generateToken(user);

    res.json({

      success: true,

      token,

      role:
        user.role,
    });

  } catch (err) {

    console.error(err);

    res.status(500).json({

      success: false,

      msg:
        "Server Error",
    });
  }
};


// =====================================
// LOGIN PASSWORD
// =====================================

exports.loginWithPassword =
async (req, res) => {

  try {

    const {

      email,

      password,

    } = req.body;

    const user =
      await User.findOne({
        email,
      });

    if (!user) {

      return res.status(401).json({

        success: false,

        msg:
          "Invalid credentials",
      });
    }

    const isMatch =
      await user.matchPassword(
        password
      );

    if (!isMatch) {

      return res.status(401).json({

        success: false,

        msg:
          "Invalid credentials",
      });
    }

    const token =
      generateToken(user);

    res.json({

      success: true,

      token,

      role:
        user.role,

      hospitalId:
        user.hospitalId,
    });

  } catch (err) {

    console.error(err);

    res.status(500).json({

      success: false,

      msg:
        "Server Error",
    });
  }
};


// =====================================
// SEND OTP
// =====================================

exports.sendOtp =
async (req, res) => {

  try {

    const {

      mobileNumber,

    } = req.body;

    if (!mobileNumber) {

      return res.status(400).json({

        success: false,

        msg:
          "Mobile number required",
      });
    }

    const otp = "123456";

    await OtpLog.create({

      mobileNumber,

      otp,
    });

    res.json({

      success: true,

      msg:
        "OTP sent successfully",

      otp,
    });

  } catch (err) {

    console.error(err);

    res.status(500).json({

      success: false,

      msg:
        "Server Error",
    });
  }
};


// =====================================
// VERIFY OTP
// =====================================

exports.verifyOtp =
async (req, res) => {

  try {

    const {

      mobileNumber,

      otp,

    } = req.body;

    const otpRecord =
      await OtpLog.findOne({

        mobileNumber,

        otp,
      });

    if (!otpRecord) {

      return res.status(400).json({

        success: false,

        msg:
          "Invalid OTP",
      });
    }

    let user =
      await User.findOne({

        mobileNumber,
      });

    if (!user) {

      user =
        await User.create({

          fullName:
            "Patient User",

          email:
            `${mobileNumber}@medtripz.com`,

          password:
            "123456",

          mobileNumber,

          role:
            "patient",
        });
    }

    const token =
      generateToken(user);

    res.json({

      success: true,

      token,

      user,
    });

  } catch (err) {

    console.error(err);

    res.status(500).json({

      success: false,

      msg:
        "Server Error",
    });
  }
};


// =====================================
// GET CURRENT USER
// =====================================

exports.getMe =
async (req, res) => {

  try {

    const user =
      await User.findById(

        req.user.userId
      )

      .select("-password");

    res.json({

      success: true,

      user,
    });

  } catch (err) {

    console.error(err);

    res.status(500).json({

      success: false,

      msg:
        "Server Error",
    });
  }
};


// =====================================
// UPDATE PROFILE
// =====================================

exports.updateProfile =
async (req, res) => {

  try {

    const user =
      await User.findByIdAndUpdate(

        req.user.userId,

        req.body,

        {

          new: true,
        }
      )

      .select("-password");

    res.json({

      success: true,

      user,
    });

  } catch (err) {

    console.error(err);

    res.status(500).json({

      success: false,

      msg:
        "Server Error",
    });
  }
};