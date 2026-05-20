const jwt =
    require("jsonwebtoken");

const User =
    require("../models/User");

module.exports =
    async (
      req,
      res,
      next
    ) => {

  try {

    // =====================================
    // GET TOKEN
    // =====================================

    const authHeader =
      req.headers.authorization;

    if (!authHeader) {

      return res.status(401).json({

        success: false,

        msg:
          "No token provided",
      });
    }

    // =====================================
    // REMOVE BEARER
    // =====================================

    const token =
      authHeader.startsWith(
        "Bearer "
      )

      ? authHeader.split(" ")[1]

      : authHeader;

    // =====================================
    // VERIFY TOKEN
    // =====================================

    const decoded =
      jwt.verify(

        token,

        process.env.JWT_SECRET
      );

    // =====================================
    // GET USER
    // =====================================

    const user =
      await User.findById(
        decoded.userId
      ).select("-password");

    if (!user) {

      return res.status(401).json({

        success: false,

        msg:
          "User not found",
      });
    }

    // =====================================
    // CHECK ACTIVE
    // =====================================

    if (!user.active) {

      return res.status(403).json({

        success: false,

        msg:
          "Account disabled",
      });
    }

    // =====================================
    // ATTACH USER
    // =====================================

    req.user = {

      userId:
        user._id,

      role:
        user.role,

      hospitalId:
        user.hospitalId,

      email:
        user.email,
    };

    next();

  } catch (err) {

    console.error(err);

    return res.status(401).json({

      success: false,

      msg:
        "Invalid token",
    });
  }
};