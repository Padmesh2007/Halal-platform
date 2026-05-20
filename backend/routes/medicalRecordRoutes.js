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

  createMedicalRecord,

  getPatientRecords,

  getHospitalAccessibleRecords,

  shareMedicalRecord,

  deleteMedicalRecord,

} =
require(
  "../controllers/medicalRecordController"
);


// =====================================
// CREATE RECORD
// =====================================

router.post(

  "/",

  auth,

  upload.single("file"),

  createMedicalRecord
);


// =====================================
// PATIENT RECORDS
// =====================================

router.get(

  "/patient/:patientId",

  auth,

  getPatientRecords
);


// =====================================
// HOSPITAL ACCESS
// =====================================

router.get(

  "/hospital",

  auth,

  getHospitalAccessibleRecords
);


// =====================================
// SHARE RECORD
// =====================================

router.put(

  "/share/:id",

  auth,

  shareMedicalRecord
);


// =====================================
// DELETE
// =====================================

router.delete(

  "/:id",

  auth,

  deleteMedicalRecord
);


module.exports =
    router;