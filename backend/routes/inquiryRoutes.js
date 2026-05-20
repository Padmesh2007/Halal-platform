const router =
    require("express")
    .Router();

const upload =
    require(
      "../config/multer"
    );

const auth =
    require(
      "../middleware/auth"
    );

const {

  superAdminOnly,

  hospitalOnly,

} =
require(
  "../middleware/roles"
);

const {

  // =====================================
  // CREATE
  // =====================================

  submitInquiry,

  // =====================================
  // PATIENT
  // =====================================

  getPatientInquiries,

  // =====================================
  // HOSPITAL
  // =====================================

  getHospitalInquiries,

  acceptInquiry,

  rejectInquiry,

  // =====================================
  // STATUS
  // =====================================

  updateInquiryStatus,

  // =====================================
  // SUPER ADMIN
  // =====================================

  getSuperAdminInquiries,

  assignHospitalToInquiry,

} =
require(
  "../controllers/inquiryController"
);


// =====================================
// CREATE INQUIRY
// =====================================

router.post(

  "/",

  upload.array(
    "reports",
    10
  ),

  submitInquiry
);


// =====================================
// PATIENT ROUTES
// =====================================

router.get(

  "/patient",

  auth,

  getPatientInquiries
);


// =====================================
// HOSPITAL ROUTES
// =====================================

router.get(

  "/hospital",

  auth,

  hospitalOnly,

  getHospitalInquiries
);


router.put(

  "/accept/:id",

  auth,

  hospitalOnly,

  acceptInquiry
);


router.put(

  "/reject/:id",

  auth,

  hospitalOnly,

  rejectInquiry
);


// =====================================
// UPDATE STATUS
// =====================================

router.patch(

  "/status/:id",

  auth,

  updateInquiryStatus
);


// =====================================
// SUPER ADMIN
// =====================================

router.get(

  "/all",

  auth,

  superAdminOnly,

  getSuperAdminInquiries
);


router.put(

  "/assign/:id",

  auth,

  superAdminOnly,

  assignHospitalToInquiry
);


module.exports =
    router;