const mongoose =
    require("mongoose");

const changeRequestSchema =
    new mongoose.Schema({

  // =====================================
  // HOSPITAL RELATED
  // =====================================

  hospitalId: {

    type:
      mongoose.Schema.Types.ObjectId,

    ref: "Hospital",

    required: true,
  },

  // =====================================
  // WHO REQUESTED
  // =====================================

  requestedBy: {

    type:
      mongoose.Schema.Types.ObjectId,

    ref: "User",

    required: true,
  },

  requesterRole: {

    type: String,

    enum: [

      "hospital_admin",

      "patient",
    ],

    required: true,
  },

  // =====================================
  // CHANGE TYPE
  // =====================================

  type: {

    type: String,

    enum: [

      // Hospital Profile

      "profile",

      "location",

      "banner",

      "department",

      "doctor",

      "treatment",

      "compliance",

      // Patient Related

      "patient_profile",

      "patient_history",

      "patient_support",
    ],

    required: true,
  },

  // =====================================
  // CURRENT DATA
  // =====================================

  currentData: {

    type: Object,
  },

  // =====================================
  // REQUESTED CHANGES
  // =====================================

  proposedData: {

    type: Object,

    required: true,
  },

  // =====================================
  // APPROVAL STATUS
  // =====================================

  status: {

    type: String,

    enum: [

      "pending",

      "approved",

      "rejected",
    ],

    default: "pending",
  },

  // =====================================
  // SUPER ADMIN REVIEW
  // =====================================

  reviewedBy: {

    type:
      mongoose.Schema.Types.ObjectId,

    ref: "User",
  },

  reviewedAt: {

    type: Date,
  },

  adminComment: {

    type: String,
  },

}, {

  timestamps: true,
});

module.exports =
    mongoose.model(
      "ChangeRequest",
      changeRequestSchema
    );