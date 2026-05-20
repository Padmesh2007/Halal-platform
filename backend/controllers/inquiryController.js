const Inquiry =
    require("../models/Inquiry");

const Hospital =
    require("../models/Hospital");


// ============================================
// CREATE INQUIRY
// ============================================

exports.submitInquiry =
async (req, res) => {

  try {

    const {

      hospitalId,

      patientId,

      patientName,

      patientEmail,

      patientPhone,

      message,

      treatmentInterest,

      medicalHistory,

      priority,

    } = req.body || {};

    // =====================================
    // VALIDATION
    // =====================================

    if (

      !patientName ||

      !patientEmail ||

      !patientPhone ||

      !message

    ) {

      return res.status(400).json({

        success: false,

        msg:
          "Required fields missing",
      });
    }

    // =====================================
    // GENERATE PATIENT CODE
    // =====================================

    const patientCode =

      "PAT-" +

      Math.floor(
        10000 +
        Math.random() * 90000
      );

    // =====================================
    // AUTO MATCH HOSPITALS
    // =====================================

    let autoAssignedHospital =
      null;

    let assignedHospitalIds =
      [];

    if (treatmentInterest) {

      const matchedHospitals =
        await Hospital.find({

          treatmentAreas: {

            $in: [
              treatmentInterest
            ]
          },

          onboardingStatus:
            "completed",

          approvalStatus:
            "approved",
        });

      if (
        matchedHospitals.length > 0
      ) {

        autoAssignedHospital =
          matchedHospitals[0]._id;

        assignedHospitalIds =
          matchedHospitals.map(
            (h) => h._id
          );
      }
    }

    // =====================================
    // CREATE INQUIRY
    // =====================================

    const inquiry =
      await Inquiry.create({

        patientId,

        patientCode,

        patientName,

        patientEmail,

        patientPhone,

        message,

        medicalHistory,

        treatmentInterest,

        priority:
          priority || "medium",

        sourceHospitalId:
          hospitalId || null,

        hospitalId:
          autoAssignedHospital,

        assignedHospitalIds,

        status:
          autoAssignedHospital

          ? "assigned"

          : "pending",

        trackingLogs: [

          {

            status:
              autoAssignedHospital

              ? "assigned"

              : "pending",

            note:
              autoAssignedHospital

              ? "Hospital assigned automatically"

              : "Waiting for hospital assignment",

            updatedBy:
              patientId || null,
          }
        ],
      });

    const uploadedReports =

       req.files

    ? req.files.map(
        (file) => file.originalname
      )

    : [];
    // =====================================
    // SOCKET EVENT
    // =====================================

    if (global.io) {

      global.io.emit(

        "newInquiry",

        inquiry
      );
    }

    res.status(201).json({

      success: true,

      msg:
        "Inquiry submitted successfully",

      inquiry,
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


// ============================================
// SUPER ADMIN - GET ALL INQUIRIES
// ============================================

exports.getSuperAdminInquiries =
async (req, res) => {

  try {

    const inquiries =
      await Inquiry.find()

      .populate(
        "hospitalId",
        "name city country"
      )

      .populate(
        "sourceHospitalId",
        "name"
      )

      .populate(
        "patientId",
        "fullName email"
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


// ============================================
// ASSIGN HOSPITAL
// ============================================

exports.assignHospitalToInquiry =
async (req, res) => {

  try {

    const { id } =
      req.params;

    const {
      hospitalId,
    } = req.body;

    const inquiry =
      await Inquiry.findById(
        id
      );

    if (!inquiry) {

      return res.status(404).json({

        success: false,

        msg:
          "Inquiry not found",
      });
    }

    inquiry.hospitalId =
      hospitalId;

    inquiry.status =
      "assigned";

    inquiry.assignedBy =
      req.user.userId;

    inquiry.trackingLogs.push({

      status:
        "assigned",

      note:
        "Hospital assigned by admin",

      updatedBy:
        req.user.userId,
    });

    await inquiry.save();

    res.json({

      success: true,

      msg:
        "Hospital assigned",

      inquiry,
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


// ============================================
// HOSPITAL ACCEPT
// ============================================

exports.acceptInquiry =
async (req, res) => {

  try {

    const inquiry =
      await Inquiry.findById(

        req.params.id
      );

    if (!inquiry) {

      return res.status(404).json({

        success: false,

        msg:
          "Inquiry not found",
      });
    }

    inquiry.status =
      "accepted";

    inquiry.acceptedAt =
      new Date();

    inquiry.trackingLogs.push({

      status:
        "accepted",

      note:
        "Hospital accepted inquiry",

      updatedBy:
        req.user.userId,
    });

    await inquiry.save();

    res.json({

      success: true,

      msg:
        "Inquiry accepted",

      inquiry,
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


// ============================================
// HOSPITAL REJECT
// ============================================

exports.rejectInquiry =
async (req, res) => {

  try {

    const {
      reason,
    } = req.body;

    const inquiry =
      await Inquiry.findById(

        req.params.id
      );

    if (!inquiry) {

      return res.status(404).json({

        success: false,

        msg:
          "Inquiry not found",
      });
    }

    inquiry.status =
      "rejected";

    inquiry.hospitalResponse =
      reason || "Rejected";

    inquiry.trackingLogs.push({

      status:
        "rejected",

      note:
        reason || "Rejected by hospital",

      updatedBy:
        req.user.userId,
    });

    await inquiry.save();

    res.json({

      success: true,

      msg:
        "Inquiry rejected",

      inquiry,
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


// ============================================
// HOSPITAL INQUIRIES
// ============================================

exports.getHospitalInquiries =
async (req, res) => {

  try {

    const inquiries =
      await Inquiry.find({

        hospitalId:
          req.user.hospitalId,
      })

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


// ============================================
// PATIENT INQUIRIES
// ============================================

exports.getPatientInquiries =
async (req, res) => {

  try {

    const inquiries =
      await Inquiry.find({

        patientId:
          req.user.userId,
      })

      .populate(
        "hospitalId",
        "name city country"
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


// ============================================
// UPDATE INQUIRY STATUS
// ============================================

exports.updateInquiryStatus =
async (req, res) => {

  try {

    const {
      status,
      note,
    } = req.body;

    const allowedStatuses = [

      "pending",

      "assigned",

      "accepted",

      "rejected",

      "in_progress",

      "resolved",

      "completed",

      "closed",

      "cancelled",
    ];

    if (

      !allowedStatuses.includes(
        status
      )

    ) {

      return res.status(400).json({

        success: false,

        msg:
          "Invalid status",
      });
    }

    const inquiry =
      await Inquiry.findById(

        req.params.id
      );

    if (!inquiry) {

      return res.status(404).json({

        success: false,

        msg:
          "Inquiry not found",
      });
    }

    inquiry.status =
      status;

    inquiry.trackingLogs.push({

      status,

      note:
        note ||
        "Status updated",

      updatedBy:
        req.user.userId,
    });

    if (
      status === "completed"
    ) {

      inquiry.completedAt =
        new Date();
    }

    await inquiry.save();

    res.json({

      success: true,

      msg:
        "Inquiry updated",

      inquiry,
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