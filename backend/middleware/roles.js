const roles = {

  // =====================================
  // HOSPITAL ACCESS
  // =====================================

  hospitalOnly: (
    req,
    res,
    next
  ) => {

    if (
      req.user.role !== "hospital_admin"
    ) {

      return res.status(403).json({

        success: false,

        msg:
          "Hospital access only",
      });
    }

    next();
  },


  // =====================================
  // SUPER ADMIN ACCESS
  // =====================================

  superAdminOnly: (
    req,
    res,
    next
  ) => {

    if (
      req.user.role !== "super_admin"
    ) {

      return res.status(403).json({

        success: false,

        msg:
          "Super Admin access only",
      });
    }

    next();
  },


  // =====================================
  // PATIENT ACCESS
  // =====================================

  patientOnly: (
    req,
    res,
    next
  ) => {

    if (
      req.user.role !== "patient"
    ) {

      return res.status(403).json({

        success: false,

        msg:
          "Patient access only",
      });
    }

    next();
  },


  // =====================================
  // ADMIN + HOSPITAL
  // =====================================

  adminOrHospital: (
    req,
    res,
    next
  ) => {

    if (

      req.user.role !==
        "super_admin"

      &&

      req.user.role !==
        "hospital_admin"

    ) {

      return res.status(403).json({

        success: false,

        msg:
          "Unauthorized access",
      });
    }

    next();
  },


  // =====================================
  // ALL AUTH USERS
  // =====================================

  authenticatedUser: (
    req,
    res,
    next
  ) => {

    if (!req.user) {

      return res.status(401).json({

        success: false,

        msg:
          "Authentication required",
      });
    }

    next();
  },
};

module.exports = roles;