const router =
    require("express")
    .Router();

const auth =
    require(
      "../middleware/auth"
    );

const {

  superAdminOnly,

} =
require(
  "../middleware/roles"
);

const {

  createTicket,

  getMyTickets,

  getAllTickets,

  updateTicketStatus,

  addConversation,

} =
require(
  "../controllers/supportController"
);


// =====================================
// CREATE
// =====================================

router.post(

  "/",

  auth,

  createTicket
);


// =====================================
// MY TICKETS
// =====================================

router.get(

  "/my",

  auth,

  getMyTickets
);


// =====================================
// ADMIN ALL
// =====================================

router.get(

  "/all",

  auth,

  superAdminOnly,

  getAllTickets
);


// =====================================
// UPDATE STATUS
// =====================================

router.put(

  "/status/:id",

  auth,

  superAdminOnly,

  updateTicketStatus
);


// =====================================
// CONVERSATIONS
// =====================================

router.post(

  "/conversation/:id",

  auth,

  addConversation
);


module.exports =
    router;