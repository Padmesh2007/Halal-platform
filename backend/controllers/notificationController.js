const Notification =
    require(
      "../models/Notification"
    );


// =====================================
// CREATE NOTIFICATION
// =====================================

exports.createNotification =
async ({

  userId,

  type,

  title,

  message,

  inquiryId,

  hospitalId,

  priority,

}) => {

  try {

    const notification =
      await Notification.create({

        userId,

        type,

        title,

        message,

        inquiryId,

        hospitalId,

        priority:
          priority || "medium",
      });

    // =================================
    // REAL-TIME SOCKET
    // =================================

    if (global.io) {

      global.io.to(

        userId.toString()

      ).emit(

        "newNotification",

        notification
      );
    }

    return notification;

  } catch (err) {

    console.error(err);
  }
};


// =====================================
// GET MY NOTIFICATIONS
// =====================================

exports.getMyNotifications =
async (req, res) => {

  try {

    const notifications =
      await Notification.find({

        userId:
          req.user.userId,
      })

      .sort("-createdAt");

    res.json({

      success: true,

      notifications,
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
// MARK AS READ
// =====================================

exports.markAsRead =
async (req, res) => {

  try {

    const notification =
      await Notification.findByIdAndUpdate(

        req.params.id,

        {
          isRead: true,
        },

        {
          new: true,
        }
      );

    if (!notification) {

      return res.status(404).json({

        success: false,

        msg:
          "Notification not found",
      });
    }

    res.json({

      success: true,

      msg:
        "Notification read",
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
// DELETE NOTIFICATION
// =====================================

exports.deleteNotification =
async (req, res) => {

  try {

    await Notification.findByIdAndDelete(

      req.params.id
    );

    res.json({

      success: true,

      msg:
        "Notification deleted",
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