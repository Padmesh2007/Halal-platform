const mongoose =
    require("mongoose");

const consultationRoomSchema =
    new mongoose.Schema({

  // =====================================
  // APPOINTMENT
  // =====================================

  appointmentId: {

    type:
      mongoose.Schema.Types.ObjectId,

    ref: "Appointment",

    required: true,
  },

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
  // ROOM
  // =====================================

  roomId: {

    type: String,

    required: true,

    unique: true,
  },

  roomType: {

    type: String,

    enum: [

      "video",

      "audio",

      "chat",
    ],

    default: "video",
  },

  // =====================================
  // STATUS
  // =====================================

  status: {

    type: String,

    enum: [

      "waiting",

      "active",

      "completed",

      "cancelled",
    ],

    default: "waiting",
  },

  // =====================================
  // CALL MASKING
  // =====================================

  maskedCallSid: {

    type: String,

    default: "",
  },

  // =====================================
  // CHAT
  // =====================================

  messages: [

    {

      senderId: {

        type:
          mongoose.Schema.Types.ObjectId,

        ref: "User",
      },

      senderRole: {

        type: String,
      },

      message: {

        type: String,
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
      "ConsultationRoom",
      consultationRoomSchema
    );