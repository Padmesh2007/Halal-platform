const SupportTicket =
    require(
      "../models/SupportTicket"
    );


// =====================================
// CREATE TICKET
// =====================================

exports.createTicket =
async (req, res) => {

  try {

    const {

      subject,

      description,

      category,

      priority,

    } = req.body;

    const ticket =
      await SupportTicket.create({

        createdBy:
          req.user.userId,

        role:
          req.user.role,

        hospitalId:
          req.user.hospitalId
          || null,

        subject,

        description,

        category,

        priority,
      });

    // ===============================
    // SOCKET EVENT
    // ===============================

    if (global.io) {

      global.io.emit(

        "newSupportTicket",

        ticket
      );
    }

    res.status(201).json({

      success: true,

      msg:
        "Support ticket created",

      ticket,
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
// GET MY TICKETS
// =====================================

exports.getMyTickets =
async (req, res) => {

  try {

    const tickets =
      await SupportTicket.find({

        createdBy:
          req.user.userId,
      })

      .sort("-createdAt");

    res.json({

      success: true,

      tickets,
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
// ADMIN GET ALL
// =====================================

exports.getAllTickets =
async (req, res) => {

  try {

    const tickets =
      await SupportTicket.find()

      .populate(
        "createdBy",
        "fullName email role"
      )

      .populate(
        "hospitalId",
        "name"
      )

      .sort("-createdAt");

    res.json({

      success: true,

      tickets,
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

exports.updateTicketStatus =
async (req, res) => {

  try {

    const {

      status,

    } = req.body;

    const ticket =
      await SupportTicket.findByIdAndUpdate(

        req.params.id,

        {

          status,

          assignedTo:
            req.user.userId,
        },

        {

          new: true,
        }
      );

    if (!ticket) {

      return res.status(404).json({

        success: false,

        msg:
          "Ticket not found",
      });
    }

    res.json({

      success: true,

      msg:
        "Ticket updated",

      ticket,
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
// ADD CONVERSATION
// =====================================

exports.addConversation =
async (req, res) => {

  try {

    const {

      message,

    } = req.body;

    const ticket =
      await SupportTicket.findById(

        req.params.id
      );

    if (!ticket) {

      return res.status(404).json({

        success: false,

        msg:
          "Ticket not found",
      });
    }

    ticket.conversations.push({

      senderId:
        req.user.userId,

      senderRole:
        req.user.role,

      message,
    });

    await ticket.save();

    // ===============================
    // REALTIME SOCKET
    // ===============================

    if (global.io) {

      global.io.emit(

        "supportConversation",

        ticket
      );
    }

    res.json({

      success: true,

      msg:
        "Message added",

      ticket,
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