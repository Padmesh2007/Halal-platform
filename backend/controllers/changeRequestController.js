const ChangeRequest =
    require(
      "../models/ChangeRequest"
    );

const Hospital =
    require(
      "../models/Hospital"
    );

const Doctor =
    require(
      "../models/Doctor"
    );

const Department =
    require(
      "../models/Department"
    );


// =====================================
// CREATE CHANGE REQUEST
// =====================================

exports.createChangeRequest =
async (req, res) => {

  try {

    const {

      hospitalId,

      type,

      proposedData,

      currentData,

    } = req.body;

    // =========================
    // SECURITY CHECK
    // =========================

    if (

      req.user.role ===
        "hospital_admin"

      &&

      req.user.hospitalId
        .toString()

      !==

      hospitalId

    ) {

      return res.status(403).json({

        success: false,

        msg:
          "Unauthorized hospital access",
      });
    }

    // =========================
    // CREATE REQUEST
    // =========================

    const request =
      await ChangeRequest.create({

        hospitalId,

        requestedBy:
          req.user.userId,

        requesterRole:
          req.user.role,

        type,

        proposedData,

        currentData,

        status:
          "pending",
      });

    res.status(201).json({

      success: true,

      msg:
        "Change request submitted",

      request,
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
// GET MY REQUESTS
// =====================================

exports.getMyRequests =
async (req, res) => {

  try {

    const requests =
      await ChangeRequest.find({

        hospitalId:
          req.user.hospitalId,
      })

      .sort("-createdAt");

    res.json({

      success: true,

      requests,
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
// GET ALL REQUESTS
// =====================================

exports.getAllRequests =
async (req, res) => {

  try {

    const requests =
      await ChangeRequest.find()

      .populate(
        "hospitalId",
        "name"
      )

      .populate(
        "requestedBy",
        "fullName email role"
      )

      .sort("-createdAt");

    res.json({

      success: true,

      requests,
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
// APPROVE REQUEST
// =====================================

exports.approveRequest =
async (req, res) => {

  try {

    const request =
      await ChangeRequest.findById(

        req.params.id
      );

    if (!request) {

      return res.status(404).json({

        success: false,

        msg:
          "Request not found",
      });
    }

    // =========================
    // PROFILE UPDATE
    // =========================

    if (

      request.type ===
        "profile"

      ||

      request.type ===
        "location"

      ||

      request.type ===
        "banner"

      ||

      request.type ===
        "compliance"

    ) {

      await Hospital.findByIdAndUpdate(

        request.hospitalId,

        request.proposedData
      );
    }


    // =========================
    // DOCTOR UPDATE
    // =========================

    if (

      request.type ===
        "doctor"

    ) {

      if (

        request.proposedData
          .doctors

      ) {

        for (

          const doctor of
          request.proposedData
            .doctors

        ) {

          await Doctor.create({

            ...doctor,

            hospitalId:
              request.hospitalId,
          });
        }
      }
    }


    // =========================
    // DEPARTMENT UPDATE
    // =========================

    if (

      request.type ===
        "department"

    ) {

      if (

        request.proposedData
          .departments

      ) {

        for (

          const department of
          request.proposedData
            .departments

        ) {

          await Department.create({

            ...department,

            hospitalId:
              request.hospitalId,
          });
        }
      }
    }


    // =========================
    // APPROVAL STATUS
    // =========================

    request.status =
      "approved";

    request.reviewedBy =
      req.user.userId;

    request.reviewedAt =
      new Date();

    request.adminComment =
      "Approved by Super Admin";

    await request.save();

    res.json({

      success: true,

      msg:
        "Request approved",

      request,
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
// REJECT REQUEST
// =====================================

exports.rejectRequest =
async (req, res) => {

  try {

    const {

      comment,

    } = req.body;

    const request =
      await ChangeRequest.findById(

        req.params.id
      );

    if (!request) {

      return res.status(404).json({

        success: false,

        msg:
          "Request not found",
      });
    }

    request.status =
      "rejected";

    request.adminComment =
      comment
      || "Rejected";

    request.reviewedBy =
      req.user.userId;

    request.reviewedAt =
      new Date();

    await request.save();

    res.json({

      success: true,

      msg:
        "Request rejected",

      request,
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