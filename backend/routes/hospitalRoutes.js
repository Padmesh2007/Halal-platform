const express =
    require("express");

const router =
    express.Router();

const auth =
    require("../middleware/auth");

const {

  hospitalOnly,

} =
require(
  "../middleware/roles"
);

const {

  createHospital,

  getHospitals,

  getHospitalById,

  updateHospitalProfile,

  addDoctor,

  addDepartment,

} =
require(
  "../controllers/hospitalController"
);


// =====================================
// PUBLIC ROUTES
// =====================================

// GET ALL APPROVED HOSPITALS

router.get(

  "/",

  getHospitals
);


// GET SINGLE PUBLIC HOSPITAL

router.get(

  "/:id/public",

  getHospitalById
);


// =====================================
// HOSPITAL PROTECTED
// =====================================

// CREATE HOSPITAL

router.post(

  "/create",

  auth,

  hospitalOnly,

  createHospital
);


// UPDATE PROFILE

router.put(

  "/update",

  auth,

  hospitalOnly,

  updateHospitalProfile
);


// ADD DOCTOR

router.post(

  "/doctor",

  auth,

  hospitalOnly,

  addDoctor
);


// ADD DEPARTMENT

router.post(

  "/department",

  auth,

  hospitalOnly,

  addDepartment
);


module.exports =
    router;