const router =
    require("express")
    .Router();

const auth =
    require(
      "../middleware/auth"
    );

const upload =
    require(
      "../config/multer"
    );

const {
  superAdminOnly,
} =
require(
  "../middleware/roles"
);


// =====================================
// AUTH CONTROLLER
// =====================================

const authController =
    require(
      "../controllers/authController"
    );


// =====================================
// ADMIN CONTROLLER
// =====================================

const adminController =
    require(
      "../controllers/adminController"
    );


// =====================================
// CHANGE REQUEST CONTROLLER
// =====================================

const changeRequestController =
    require(
      "../controllers/changeRequestController"
    );


// =====================================
// DEBUG
// =====================================

console.log({

  superAdminLogin:
    typeof authController.superAdminLogin,

  getAllHospitals:
    typeof adminController.getAllHospitals,

  getPendingHospitals:
    typeof adminController.getPendingHospitals,

  approveHospital:
    typeof adminController.approveHospital,

  rejectHospital:
    typeof adminController.rejectHospital,

  updateHospital:
    typeof adminController.updateHospital,

  updateBanner:
    typeof adminController.updateBanner,

  suspendHospital:
    typeof adminController.suspendHospital,

  addDepartment:
    typeof adminController.addDepartment,

  addDoctor:
    typeof adminController.addDoctor,

  getAllPatients:
    typeof adminController.getAllPatients,

  getPatientById:
    typeof adminController.getPatientById,

  getAllInquiries:
    typeof adminController.getAllInquiries,

  getDashboardStats:
    typeof adminController.getDashboardStats,

  getAllRequests:
    typeof changeRequestController.getAllRequests,

  approveRequest:
    typeof changeRequestController.approveRequest,

  rejectRequest:
    typeof changeRequestController.rejectRequest,
});


// =====================================
// PUBLIC ADMIN LOGIN
// =====================================

router.post(

  "/login",

  authController.superAdminLogin
);


// =====================================
// SUPER ADMIN PROTECTION
// =====================================

router.use(

  auth,

  superAdminOnly
);


// =====================================
// DASHBOARD
// =====================================

router.get(

  "/dashboard",

  adminController.getDashboardStats
);


// =====================================
// HOSPITAL MANAGEMENT
// =====================================

router.get(

  "/hospitals",

  adminController.getAllHospitals
);

router.get(

  "/pending-hospitals",

  adminController.getPendingHospitals
);

router.put(

  "/approve-hospital/:id",

  adminController.approveHospital
);

router.put(

  "/reject-hospital/:id",

  adminController.rejectHospital
);

router.put(

  "/hospital/:id",

  adminController.updateHospital
);

router.put(

  "/hospital/banner/:id",

  upload.single("banner"),

  adminController.updateBanner
);

router.put(

  "/suspend-hospital/:id",

  adminController.suspendHospital
);


// =====================================
// DEPARTMENTS
// =====================================

router.post(

  "/departments",

  adminController.addDepartment
);


// =====================================
// DOCTORS
// =====================================

router.post(

  "/doctors",

  adminController.addDoctor
);


// =====================================
// PATIENT MANAGEMENT
// =====================================

router.get(

  "/patients",

  adminController.getAllPatients
);

router.get(

  "/patients/:id",

  adminController.getPatientById
);


// =====================================
// INQUIRIES
// =====================================

router.get(

  "/inquiries",

  adminController.getAllInquiries
);


// =====================================
// CHANGE REQUESTS
// =====================================

router.get(

  "/change-requests",

  changeRequestController.getAllRequests
);

router.put(

  "/approve-request/:id",

  changeRequestController.approveRequest
);

router.put(

  "/reject-request/:id",

  changeRequestController.rejectRequest
);


module.exports =
    router;