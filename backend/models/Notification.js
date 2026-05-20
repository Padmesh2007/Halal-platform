const mongoose =
    require("mongoose");

const notificationSchema =
    new mongoose.Schema({

  // =====================================
  // RECEIVER
  // =====================================

  userId: {

    type:
      mongoose.Schema.Types.ObjectId,

    ref: "User",

    required: true,
  },

  // =====================================
  // TYPE
  // =====================================

  type: {

    type: String,

    enum: [

      "inquiry",

      "hospital",

      "admin",

      "system",

      "support",
    ],

    default: "system",
  },

  // =====================================
  // CONTENT
  // =====================================

  title: {

    type: String,

    required: true,
  },

  message: {

    type: String,

    required: true,
  },

  // =====================================
  // LINKED DATA
  // =====================================

  inquiryId: {

    type:
      mongoose.Schema.Types.ObjectId,

    ref: "Inquiry",

    default: null,
  },

  hospitalId: {

    type:
      mongoose.Schema.Types.ObjectId,

    ref: "Hospital",

    default: null,
  },

  // =====================================
  // STATUS
  // =====================================

  isRead: {

    type: Boolean,

    default: false,
  },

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

}, {

  timestamps: true,
});

module.exports =
    mongoose.model(
      "Notification",
      notificationSchema
    );