const mongoose =
    require("mongoose");

const supportTicketSchema =
    new mongoose.Schema({

  // =====================================
  // CREATED BY
  // =====================================

  createdBy: {

    type:
      mongoose.Schema.Types.ObjectId,

    ref: "User",

    required: true,
  },

  // =====================================
  // ROLE
  // =====================================

  role: {

    type: String,

    enum: [

      "patient",

      "hospital_admin",

      "super_admin",
    ],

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

  // =====================================
  // TICKET DETAILS
  // =====================================

  subject: {

    type: String,

    required: true,
  },

  description: {

    type: String,

    required: true,
  },

  category: {

    type: String,

    enum: [

      "technical",

      "payment",

      "hospital",

      "patient",

      "inquiry",

      "account",

      "other",
    ],

    default: "other",
  },

  priority: {

    type: String,

    enum: [

      "low",

      "medium",

      "high",

      "critical",
    ],

    default: "medium",
  },

  // =====================================
  // STATUS
  // =====================================

  status: {

    type: String,

    enum: [

      "open",

      "in_progress",

      "resolved",

      "closed",
    ],

    default: "open",
  },

  // =====================================
  // ADMIN
  // =====================================

  assignedTo: {

    type:
      mongoose.Schema.Types.ObjectId,

    ref: "User",

    default: null,
  },

  // =====================================
  // CHAT / CONVERSATIONS
  // =====================================

  conversations: [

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
      "SupportTicket",
      supportTicketSchema
    );