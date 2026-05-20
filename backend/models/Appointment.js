const mongoose =
    require("mongoose");

const appointmentSchema =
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
  // DOCTOR
  // =====================================

  doctorId: {

    type:
      mongoose.Schema.Types.ObjectId,

    ref: "Doctor",

    required: true,
  },

  // =====================================
  // APPOINTMENT
  // =====================================

  appointmentDate: {

    type: Date,

    required: true,
  },

  timeSlot: {

    type: String,

    required: true,
  },

  consultationType: {

    type: String,

    enum: [

      "online",

      "offline",

      "video",

      "phone",
    ],

    default: "offline",
  },

  reason: {

    type: String,

    default: "",
  },

  // =====================================
  // STATUS
  // =====================================

  status: {

    type: String,

    enum: [

      "pending",

      "confirmed",

      "rescheduled",

      "completed",

      "cancelled",

      "missed",
    ],

    default: "pending",
  },

  // =====================================
  // RESCHEDULE
  // =====================================

  previousSchedules: [

    {

      appointmentDate:
        Date,

      timeSlot:
        String,

      changedAt: {

        type: Date,

        default: Date.now,
      }
    }
  ],

  // =====================================
  // MEETING
  // =====================================

  meetingLink: {

    type: String,

    default: "",
  },

  // =====================================
  // NOTES
  // =====================================

  doctorNotes: {

    type: String,

    default: "",
  },

  prescriptionNotes: {

    type: String,

    default: "",
  },

  // =====================================
  // REMINDERS
  // =====================================

  reminderSent: {

    type: Boolean,

    default: false,
  },

}, {

  timestamps: true,
});

module.exports =
    mongoose.model(
      "Appointment",
      appointmentSchema
    );