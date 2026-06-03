const express = require("express");
const router = express.Router();

const attendanceController = require("../controllers/attendance.controller");
const upload = require("../middleware/upload");

router.post("/create", upload.none(), attendanceController.createAttendance);

router.get("/get", attendanceController.getAllAttendance);

router.get("/:id", attendanceController.getAttendanceById);

router.put("/:id/update", upload.none(), attendanceController.updateAttendance);

router.delete("/:id/destroy", attendanceController.deleteAttendance);

module.exports = router;
