const MedicalRecord =
    require(
      "../models/MedicalRecord"
    );

const uploadToCloudinary =
    require(
      "../utils/uploadToCloudinary"
    );


// =====================================
// CREATE RECORD
// =====================================

exports.createMedicalRecord =
async (req, res) => {

  try {

    const {

      patientId,

      title,

      description,

      category,

      diagnosis,

      treatment,

      medications,

      allergies,

      notes,

      visibility,

    } = req.body;

    if (!req.file) {

      return res.status(400).json({

        success: false,

        msg:
          "File required",
      });
    }

    // ===============================
    // CLOUDINARY
    // ===============================

    const fileUrl =
      await uploadToCloudinary(

        req.file.buffer,

        "medical-records"
      );

    // ===============================
    // CREATE RECORD
    // ===============================

    const record =
      await MedicalRecord.create({

        patientId,

        hospitalId:
          req.user.hospitalId,

        title,

        description,

        category,

        diagnosis,

        treatment,

        medications,

        allergies,

        notes,

        visibility,

        fileUrl,

        fileType:
          req.file.mimetype,

        uploadedBy:
          req.user.userId,
      });

    res.status(201).json({

      success: true,

      msg:
        "Medical record uploaded",

      record,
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
// PATIENT RECORDS
// =====================================

exports.getPatientRecords =
async (req, res) => {

  try {

    const records =
      await MedicalRecord.find({

        patientId:
          req.params.patientId,
      })

      .populate(
        "hospitalId",
        "name"
      )

      .sort("-createdAt");

    res.json({

      success: true,

      records,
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
// HOSPITAL ACCESS
// =====================================

exports.getHospitalAccessibleRecords =
async (req, res) => {

  try {

    const records =
      await MedicalRecord.find({

        $or: [

          {

            hospitalId:
              req.user.hospitalId,
          },

          {

            allowedHospitals:
              req.user.hospitalId,
          }
        ]
      })

      .sort("-createdAt");

    res.json({

      success: true,

      records,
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
// SHARE RECORD
// =====================================

exports.shareMedicalRecord =
async (req, res) => {

  try {

    const {

      hospitalId,

    } = req.body;

    const record =
      await MedicalRecord.findById(

        req.params.id
      );

    if (!record) {

      return res.status(404).json({

        success: false,

        msg:
          "Record not found",
      });
    }

    record.allowedHospitals.push(
      hospitalId
    );

    record.visibility =
      "shared";

    await record.save();

    res.json({

      success: true,

      msg:
        "Medical record shared",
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
// DELETE RECORD
// =====================================

exports.deleteMedicalRecord =
async (req, res) => {

  try {

    await MedicalRecord.findByIdAndDelete(

      req.params.id
    );

    res.json({

      success: true,

      msg:
        "Record deleted",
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