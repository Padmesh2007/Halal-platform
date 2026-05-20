const mongoose =
    require("mongoose");

const medicalRecordSchema =
    new mongoose.Schema({

  // =====================================
  // PATIENT
  // =====================================

  patientId: {

    type:
      mongoose.Schema.Types.ObjectId,

    ref: "User",

    required: true,
  },

  // =====================================
  // HOSPITAL
  // =====================================

  hospitalId: {

    type:
      mongoose.Schema.Types.ObjectId,

    ref: "Hospital",

    required: true,
  },

  // =====================================
  // BASIC DETAILS
  // =====================================

  title: {

    type: String,

    required: true,
  },

  description: {

    type: String,

    default: "",
  },

  category: {

    type: String,

    enum: [

      "report",

      "prescription",

      "scan",

      "lab",

      "discharge",

      "other",
    ],

    default: "report",
  },

  // =====================================
  // FILES
  // =====================================

  fileUrl: {

    type: String,

    required: true,
  },

  fileType: {

    type: String,

    default: "",
  },

  // =====================================
  // MEDICAL DATA
  // =====================================

  diagnosis: {

    type: String,

    default: "",
  },

  treatment: {

    type: String,

    default: "",
  },

  medications: [

    {
      type: String,
    }
  ],

  allergies: [

    {
      type: String,
    }
  ],

  notes: {

    type: String,

    default: "",
  },

  // =====================================
  // ACCESS CONTROL
  // =====================================

  visibility: {

    type: String,

    enum: [

      "private",

      "hospital",

      "shared",
    ],

    default: "hospital",
  },

  allowedHospitals: [

    {

      type:
        mongoose.Schema.Types.ObjectId,

      ref: "Hospital",
    }
  ],

  uploadedBy: {

    type:
      mongoose.Schema.Types.ObjectId,

    ref: "User",
  },

}, {

  timestamps: true,
});

module.exports =
    mongoose.model(
      "MedicalRecord",
      medicalRecordSchema
    );