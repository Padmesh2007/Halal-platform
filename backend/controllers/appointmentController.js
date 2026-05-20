const Appointment =
    require(
      "../models/Appointment"
    );

const Doctor =
    require(
      "../models/Doctor"
    );


// =====================================
// BOOK APPOINTMENT
// =====================================

exports.bookAppointment =
async (req, res) => {

  try {

    const {

      hospitalId,

      doctorId,

      appointmentDate,

      timeSlot,

      consultationType,

      reason,

    } = req.body;

    // ===============================
    // CHECK DOCTOR
    // ===============================

    const doctor =
      await Doctor.findById(
        doctorId
      );

    if (!doctor) {

      return res.status(404).json({

        success: false,

        msg:
          "Doctor not found",
      });
    }

    // ===============================
    // SLOT CHECK
    // ===============================

    const existingAppointment =
      await Appointment.findOne({

        doctorId,

        appointmentDate,

        timeSlot,

        status: {

          $ne:
            "cancelled",
        }
      });

    if (existingAppointment) {

      return res.status(400).json({

        success: false,

        msg:
          "Slot already booked",
      });
    }

    // ===============================
    // CREATE
    // ===============================

    const appointment =
      await Appointment.create({

        patientId:
          req.user.userId,

        hospitalId,

        doctorId,

        appointmentDate,

        timeSlot,

        consultationType,

        reason,
      });

    res.status(201).json({

      success: true,

      msg:
        "Appointment booked",

      appointment,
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
// GET PATIENT APPOINTMENTS
// =====================================

exports.getPatientAppointments =
async (req, res) => {

  try {

    const appointments =
      await Appointment.find({

        patientId:
          req.user.userId,
      })

      .populate(
        "hospitalId",
        "name"
      )

      .populate(
        "doctorId",
        "name specialization"
      )

      .sort("-appointmentDate");

    res.json({

      success: true,

      appointments,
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
// GET HOSPITAL APPOINTMENTS
// =====================================

exports.getHospitalAppointments =
async (req, res) => {

  try {

    const appointments =
      await Appointment.find({

        hospitalId:
          req.user.hospitalId,
      })

      .populate(
        "patientId",
        "fullName email"
      )

      .populate(
        "doctorId",
        "name specialization"
      )

      .sort("-appointmentDate");

    res.json({

      success: true,

      appointments,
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
// UPDATE STATUS
// =====================================

exports.updateAppointmentStatus =
async (req, res) => {

  try {

    const {

      status,

    } = req.body;

    const appointment =
      await Appointment.findByIdAndUpdate(

        req.params.id,

        {

          status,
        },

        {

          new: true,
        }
      );

    if (!appointment) {

      return res.status(404).json({

        success: false,

        msg:
          "Appointment not found",
      });
    }

    res.json({

      success: true,

      msg:
        "Appointment updated",

      appointment,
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
// RESCHEDULE
// =====================================

exports.rescheduleAppointment =
async (req, res) => {

  try {

    const {

      appointmentDate,

      timeSlot,

    } = req.body;

    const appointment =
      await Appointment.findById(

        req.params.id
      );

    if (!appointment) {

      return res.status(404).json({

        success: false,

        msg:
          "Appointment not found",
      });
    }

    // ===============================
    // STORE OLD
    // ===============================

    appointment.previousSchedules.push({

      appointmentDate:
        appointment.appointmentDate,

      timeSlot:
        appointment.timeSlot,
    });

    // ===============================
    // UPDATE
    // ===============================

    appointment.appointmentDate =
      appointmentDate;

    appointment.timeSlot =
      timeSlot;

    appointment.status =
      "rescheduled";

    await appointment.save();

    res.json({

      success: true,

      msg:
        "Appointment rescheduled",

      appointment,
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