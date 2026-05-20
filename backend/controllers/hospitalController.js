const Hospital =
    require("../models/Hospital");

const Doctor =
    require("../models/Doctor");

const Department =
    require("../models/Department");


// =====================================
// CREATE HOSPITAL
// =====================================

exports.createHospital =
async (req, res) => {

  try {

    const existingHospital =
      await Hospital.findOne({

        name:
          req.body.name,
      });

    if (existingHospital) {

      return res.status(400).json({

        success: false,

        msg:
          "Hospital already exists",
      });
    }

    const hospital =
      await Hospital.create({

        ...req.body,

        createdBy:
          req.user.userId,

        approvalStatus:
          "pending",
      });

    res.status(201).json({

      success: true,

      msg:
        "Hospital created successfully",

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
// GET ALL HOSPITALS
// =====================================

exports.getHospitals =
async (req, res) => {

  try {

    const hospitals =
      await Hospital.find({

        approvalStatus:
          "approved",
      })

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
// GET PUBLIC HOSPITAL
// =====================================

exports.getHospitalById =
async (req, res) => {

  try {

    const hospital =
      await Hospital.findById(

        req.params.id
      );

    if (!hospital) {

      return res.status(404).json({

        success: false,

        msg:
          "Hospital not found",
      });
    }

    // =================================
    // RELATED DATA
    // =================================

    const doctors =
      await Doctor.find({

        hospitalId:
          hospital._id,
      });

    const departments =
      await Department.find({

        hospitalId:
          hospital._id,
      });

    res.json({

      success: true,

      hospital,

      doctors,

      departments,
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
// UPDATE HOSPITAL PROFILE
// =====================================

exports.updateHospitalProfile =
async (req, res) => {

  try {

    const hospital =
      await Hospital.findByIdAndUpdate(

        req.user.hospitalId,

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

    // =================================
    // REALTIME UPDATE
    // =================================

    if (global.io) {

      global.io.emit(

        "hospitalUpdated",

        hospital
      );
    }

    res.json({

      success: true,

      msg:
        "Hospital updated successfully",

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
// ADD DOCTOR
// =====================================

exports.addDoctor =
async (req, res) => {

  try {

    const doctor =
      await Doctor.create({

        ...req.body,

        hospitalId:
          req.user.hospitalId,
      });

    // =================================
    // REALTIME
    // =================================

    if (global.io) {

      global.io.emit(

        "doctorAdded",

        doctor
      );
    }

    res.status(201).json({

      success: true,

      msg:
        "Doctor added successfully",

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
// ADD DEPARTMENT
// =====================================

exports.addDepartment =
async (req, res) => {

  try {

    const department =
      await Department.create({

        ...req.body,

        hospitalId:
          req.user.hospitalId,
      });

    // =================================
    // REALTIME
    // =================================

    if (global.io) {

      global.io.emit(

        "departmentAdded",

        department
      );
    }

    res.status(201).json({

      success: true,

      msg:
        "Department added successfully",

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