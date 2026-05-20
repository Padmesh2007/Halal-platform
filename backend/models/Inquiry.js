const mongoose =
    require("mongoose");

const inquirySchema =
    new mongoose.Schema({

  // =====================================
  // PATIENT
  // =====================================

  patientId: {

    type:
      mongoose.Schema.Types.ObjectId,

    ref: "User",

    required: false,
  },

  patientCode: {

    type: String,

    unique: true,
  },

  patientName: {

    type: String,

    required: true,
  },

  patientEmail: {

    type: String,

    required: true,
  },

  patientPhone: {

    type: String,

    required: true,
  },

  // =====================================
  // HOSPITAL
  // =====================================

  hospitalId: {

    type:
      mongoose.Schema.Types.ObjectId,

    ref: "Hospital",

    default: null,
  },

  sourceHospitalId: {

    type:
      mongoose.Schema.Types.ObjectId,

    ref: "Hospital",

    default: null,
  },

  assignedHospitalIds: [

    {

      type:
        mongoose.Schema.Types.ObjectId,

      ref: "Hospital",
    }
  ],

  assignedBy: {

    type:
      mongoose.Schema.Types.ObjectId,

    ref: "User",

    default: null,
  },

  // =====================================
  // MEDICAL DETAILS
  // =====================================

  treatmentInterest: {

    type: String,

    default:
      "General Consultation",
  },

  message: {

    type: String,

    required: true,
  },

  medicalHistory: {

    type: String,

    default: "",
  },

  reports: [

    {
      type: String,
    }
  ],

  prescriptions: [

    {
      type: String,
    }
  ],

  // =====================================
  // PRIORITY
  // =====================================

  priority: {

    type: String,

    enum: [

      "low",

      "medium",

      "high",
    ],

    default: "medium",
  },

  // =====================================
  // WORKFLOW STATUS
  // =====================================

  status: {

    type: String,

    enum: [

      "pending",

      "assigned",

      "accepted",

      "rejected",

      "in_progress",

      "resolved",

      "completed",

      "closed",

      "cancelled",
    ],

    default: "pending",
  },

  // =====================================
  // HOSPITAL RESPONSE
  // =====================================

  hospitalResponse: {

    type: String,

    default: "",
  },

  acceptedAt: {

    type: Date,
  },

  resolvedAt: {

    type: Date,
  },

  completedAt: {

    type: Date,
  },

  // =====================================
  // SUPER ADMIN NOTES
  // =====================================

  adminNotes: {

    type: String,

    default: "",
  },

  // =====================================
  // MASKED CALLING
  // =====================================

  maskedCallEnabled: {

    type: Boolean,

    default: false,
  },

  maskedCallSessionId: {

    type: String,

    default: null,
  },

  // =====================================
  // OTP SECURITY
  // =====================================

  otpVerified: {

    type: Boolean,

    default: false,
  },

  // =====================================
  // PATIENT TRACKING
  // =====================================

  trackingLogs: [

    {

      status: {

        type: String,
      },

      note: {

        type: String,
      },

      updatedBy: {

        type:
          mongoose.Schema.Types.ObjectId,

        ref: "User",
      },

      createdAt: {

        type: Date,

        default: Date.now,
      }
    }
  ],

}, {

  timestamps: true,
});

module.exports =
    mongoose.model(
      "Inquiry",
      inquirySchema
    );