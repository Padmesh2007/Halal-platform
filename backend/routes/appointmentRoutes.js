const router =
    require("express")
    .Router();

const auth =
    require(
      "../middleware/auth"
    );

const {

  hospitalOnly,

} =
require(
  "../middleware/roles"
);

const {

  bookAppointment,

  getPatientAppointments,

  getHospitalAppointments,

  updateAppointmentStatus,

  rescheduleAppointment,

} =
require(
  "../controllers/appointmentController"
);


// =====================================
// BOOK
// =====================================

router.post(

  "/",

  auth,

  bookAppointment
);


// =====================================
// PATIENT
// =====================================

router.get(

  "/patient",

  auth,

  getPatientAppointments
);


// =====================================
// HOSPITAL
// =====================================

router.get(

  "/hospital",

  auth,

  hospitalOnly,

  getHospitalAppointments
);


// =====================================
// STATUS
// =====================================

router.put(

  "/status/:id",

  auth,

  hospitalOnly,

  updateAppointmentStatus
);


// =====================================
// RESCHEDULE
// =====================================

router.put(

  "/reschedule/:id",

  auth,

  rescheduleAppointment
);


module.exports =
    router;