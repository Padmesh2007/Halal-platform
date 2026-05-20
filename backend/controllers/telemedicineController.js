const { v4: uuidv4 } =
    require("uuid");

const twilio =
    require("twilio");

const ConsultationRoom =
    require(
      "../models/ConsultationRoom"
    );

const Appointment =
    require(
      "../models/Appointment"
    );


// =====================================
// TWILIO
// =====================================

const client =
    twilio(

      process.env.TWILIO_ACCOUNT_SID,

      process.env.TWILIO_AUTH_TOKEN
    );


// =====================================
// CREATE CONSULTATION ROOM
// =====================================

exports.createConsultationRoom =
async (req, res) => {

  try {

    const {

      appointmentId,

      roomType,

    } = req.body;

    const appointment =
      await Appointment.findById(

        appointmentId
      );

    if (!appointment) {

      return res.status(404).json({

        success: false,

        msg:
          "Appointment not found",
      });
    }

    const roomId =
      uuidv4();

    const room =
      await ConsultationRoom.create({

        appointmentId,

        patientId:
          appointment.patientId,

        hospitalId:
          appointment.hospitalId,

        doctorId:
          appointment.doctorId,

        roomId,

        roomType:
          roomType || "video",
      });

    res.status(201).json({

      success: true,

      msg:
        "Consultation room created",

      room,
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
// GET ROOM
// =====================================

exports.getConsultationRoom =
async (req, res) => {

  try {

    const room =
      await ConsultationRoom.findOne({

        roomId:
          req.params.roomId,
      });

    if (!room) {

      return res.status(404).json({

        success: false,

        msg:
          "Room not found",
      });
    }

    res.json({

      success: true,

      room,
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
// MASKED CALL
// =====================================

exports.createMaskedCall =
async (req, res) => {

  try {

    const {

      patientPhone,

      hospitalPhone,

    } = req.body;

    // =================================
    // TWILIO CALL
    // =================================

    const call =
      await client.calls.create({

        twiml: `

<Response>

<Dial>

<Number>

${hospitalPhone}

</Number>

</Dial>

</Response>
        `,

        to:
          patientPhone,

        from:
          process.env.TWILIO_PHONE_NUMBER,
      });

    res.json({

      success: true,

      msg:
        "Masked call initiated",

      sid:
        call.sid,
    });

  } catch (err) {

    console.error(err);

    res.status(500).json({

      success: false,

      msg:
        "Call failed",
    });
  }
};


// =====================================
// SEND CHAT MESSAGE
// =====================================

exports.sendMessage =
async (req, res) => {

  try {

    const {

      message,

    } = req.body;

    const room =
      await ConsultationRoom.findOne({

        roomId:
          req.params.roomId,
      });

    if (!room) {

      return res.status(404).json({

        success: false,

        msg:
          "Room not found",
      });
    }

    const newMessage = {

      senderId:
        req.user.userId,

      senderRole:
        req.user.role,

      message,
    };

    room.messages.push(
      newMessage
    );

    await room.save();

    // ===============================
    // REALTIME SOCKET
    // ===============================

    if (global.io) {

      global.io.to(

        room.roomId

      ).emit(

        "newMessage",

        newMessage
      );
    }

    res.json({

      success: true,

      msg:
        "Message sent",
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