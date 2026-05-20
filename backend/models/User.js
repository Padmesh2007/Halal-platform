const mongoose =
    require("mongoose");

const bcrypt =
    require("bcryptjs");

const userSchema =
    new mongoose.Schema({

  // =====================================
  // ROLE SYSTEM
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
  // BASIC INFO
  // =====================================

  fullName: {

    type: String,

    required: true,
  },

  email: {

    type: String,

    required: true,

    unique: true,

    lowercase: true,

    trim: true,
  },

  mobileNumber: {

    type: String,

    required: true,
  },

  // =====================================
  // AUTH
  // =====================================

  password: {

    type: String,

    required: true,
  },

  // =====================================
  // HOSPITAL LINK
  // =====================================

  hospitalId: {

    type:
      mongoose.Schema.Types.ObjectId,

    ref: "Hospital",

    default: null,
  },

  // =====================================
  // PROFILE
  // =====================================

  profileImage: {

    type: String,

    default: "",
  },

  country: {

    type: String,

    default: "",
  },

  city: {

    type: String,

    default: "",
  },

  // =====================================
  // ACCOUNT STATUS
  // =====================================

  active: {

    type: Boolean,

    default: true,
  },

  isApproved: {

    type: Boolean,

    default: false,
  },

  // =====================================
  // OTP SYSTEM
  // =====================================

  otp: {

    type: String,
  },

  otpExpires: {

    type: Date,
  },

  // =====================================
  // LAST LOGIN
  // =====================================

  lastLogin: {

    type: Date,
  },

}, {

  timestamps: true,
});


// =====================================
// HASH PASSWORD
// =====================================

userSchema.pre(
  "save",

  async function () {

    if (
      !this.isModified(
        "password"
      )
    ) return;

    const salt =
      await bcrypt.genSalt(10);

    this.password =
      await bcrypt.hash(
        this.password,
        salt
      );
  }
);


// =====================================
// MATCH PASSWORD
// =====================================

userSchema.methods
.matchPassword =
async function (
  enteredPassword
) {

  return await bcrypt.compare(

    enteredPassword,

    this.password
  );
};

module.exports =
    mongoose.model(
      "User",
      userSchema
    );