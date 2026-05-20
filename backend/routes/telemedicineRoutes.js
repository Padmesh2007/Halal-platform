const router =
    require("express")
    .Router();

const auth =
    require(
      "../middleware/auth"
    );

const {

  createConsultationRoom,

  getConsultationRoom,

  createMaskedCall,

  sendMessage,

} =
require(
  "../controllers/telemedicineController"
);


// =====================================
// CREATE ROOM
// =====================================

router.post(

  "/room",

  auth,

  createConsultationRoom
);


// =====================================
// GET ROOM
// =====================================

router.get(

  "/room/:roomId",

  auth,

  getConsultationRoom
);


// =====================================
// TWILIO MASKED CALL
// =====================================

router.post(

  "/masked-call",

  auth,

  createMaskedCall
);


// =====================================
// CHAT
// =====================================

router.post(

  "/chat/:roomId",

  auth,

  sendMessage
);


module.exports =
    router;