const Hospital =
    require("../models/Hospital");

const Department =
    require("../models/Department");

const Doctor =
    require("../models/Doctor");

const Inquiry =
    require("../models/Inquiry");

const User =
    require("../models/User");

const ChangeRequest =
    require("../models/ChangeRequest");

const uploadToCloudinary =
    require(
      "../utils/uploadToCloudinary"
    );


// =====================================
// DASHBOARD STATS
// =====================================

exports.getDashboardStats =
async (req, res) => {

  try {

    const hospitals =
      await Hospital.countDocuments();

    const patients =
      await User.countDocuments({

        role: "patient",
      });

    const inquiries =
      await Inquiry.countDocuments();

    const pendingRequests =
      await ChangeRequest.countDocuments({

        status: "pending",
      });

    res.json({

      success: true,

      stats: {

        hospitals,

        patients,

        inquiries,

        pendingRequests,
      },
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
// GET ALL HOSPITALS
// =====================================

exports.getAllHospitals =
async (req, res) => {

  try {

    const hospitals =
      await Hospital.find()

      .sort("-createdAt");

    res.json({

      success: true,

      hospitals,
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
// GET PENDING HOSPITALS
// =====================================

exports.getPendingHospitals =
async (req, res) => {

  try {

    const hospitals =
      await Hospital.find({

        approvalStatus:
          "pending",
      });

    res.json({

      success: true,

      hospitals,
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
// APPROVE HOSPITAL
// =====================================

exports.approveHospital =
async (req, res) => {

  try {

    const hospital =
      await Hospital.findByIdAndUpdate(

        req.params.id,

        {

          approvalStatus:
            "approved",
        },

        {

          new: true,
        }
      );

    if (!hospital) {

      return res.status(404).json({

        success: false,

        msg:
          "Hospital not found",
      });
    }

    res.json({

      success: true,

      msg:
        "Hospital approved",

      hospital,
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
// REJECT HOSPITAL
// =====================================

exports.rejectHospital =
async (req, res) => {

  try {

    const hospital =
      await Hospital.findByIdAndUpdate(

        req.params.id,

        {

          approvalStatus:
            "rejected",
        },

        {

          new: true,
        }
      );

    if (!hospital) {

      return res.status(404).json({

        success: false,

        msg:
          "Hospital not found",
      });
    }

    res.json({

      success: true,

      msg:
        "Hospital rejected",

      hospital,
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
// UPDATE HOSPITAL
// =====================================

exports.updateHospital =
async (req, res) => {

  try {

    const hospital =
      await Hospital.findByIdAndUpdate(

        req.params.id,

        req.body,

        {

          new: true,
        }
      );

    if (!hospital) {

      return res.status(404).json({

        success: false,

        msg:
          "Hospital not found",
      });
    }

    if (global.io) {

      global.io.emit(

        "hospitalUpdated",

        hospital
      );
    }

    res.json({

      success: true,

      msg:
        "Hospital updated",

      hospital,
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
// UPDATE BANNER
// =====================================

exports.updateBanner =
async (req, res) => {

  try {

    if (!req.file) {

      return res.status(400).json({

        success: false,

        msg:
          "No file uploaded",
      });
    }

    const imageUrl =
      await uploadToCloudinary(

        req.file.buffer,

        "hospital"
      );

    const hospital =
      await Hospital.findByIdAndUpdate(

        req.params.id,

        {

          bannerImage:
            imageUrl,
        },

        {

          new: true,
        }
      );

    res.json({

      success: true,

      msg:
        "Banner updated",

      imageUrl,

      hospital,
    });

  } catch (err) {

    console.error(err);

    res.status(500).json({

      success: false,

      msg:
        "Upload failed",
    });
  }
};


// =====================================
// SUSPEND HOSPITAL
// =====================================

exports.suspendHospital =
async (req, res) => {

  try {

    const hospital =
      await Hospital.findByIdAndUpdate(

        req.params.id,

        {

          suspended: true,
        },

        {

          new: true,
        }
      );

    res.json({

      success: true,

      msg:
        "Hospital suspended",

      hospital,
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
// ADD DEPARTMENT
// =====================================

exports.addDepartment =
async (req, res) => {

  try {

    const department =
      await Department.create(

        req.body
      );

    res.json({

      success: true,

      department,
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
// ADD DOCTOR
// =====================================

exports.addDoctor =
async (req, res) => {

  try {

    const doctor =
      await Doctor.create(

        req.body
      );

    res.json({

      success: true,

      doctor,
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
// GET ALL PATIENTS
// =====================================

exports.getAllPatients =
async (req, res) => {

  try {

    const patients =
      await User.find({

        role: "patient",
      })

      .select("-password")

      .sort("-createdAt");

    res.json({

      success: true,

      patients,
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
// GET SINGLE PATIENT
// =====================================

exports.getPatientById =
async (req, res) => {

  try {

    const patient =
      await User.findById(

        req.params.id
      )

      .select("-password");

    if (!patient) {

      return res.status(404).json({

        success: false,

        msg:
          "Patient not found",
      });
    }

    const inquiries =
      await Inquiry.find({

        patientId:
          patient._id,
      });

    res.json({

      success: true,

      patient,

      inquiries,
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
// GET ALL INQUIRIES
// =====================================

exports.getAllInquiries =
async (req, res) => {

  try {

    const inquiries =
      await Inquiry.find()

      .populate(
        "patientId",
        "fullName email"
      )

      .populate(
        "hospitalId",
        "name"
      )

      .sort("-createdAt");

    res.json({

      success: true,

      inquiries,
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