const router =
    require("express")
    .Router();

const auth =
    require(
      "../middleware/auth"
    );

const {

  getMyNotifications,

  markAsRead,

  deleteNotification,

} =
require(
  "../controllers/notificationController"
);


// =====================================
// GET MY NOTIFICATIONS
// =====================================

router.get(

  "/",

  auth,

  getMyNotifications
);


// =====================================
// MARK READ
// =====================================

router.put(

  "/read/:id",

  auth,

  markAsRead
);


// =====================================
// DELETE
// =====================================

router.delete(

  "/:id",

  auth,

  deleteNotification
);


module.exports =
    router;