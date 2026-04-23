const express = require("express");
const router = express.Router();
const {
  bookAppointment,
  getAppointments,
  cancelAppointment
} = require("../controllers/appointmentController");

router.post("/book", bookAppointment);
router.get("/:userId", getAppointments);
router.delete("/:id", cancelAppointment);

module.exports = router;