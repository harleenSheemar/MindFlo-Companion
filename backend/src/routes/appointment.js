const express = require("express");
const router = express.Router();
const appointmentController = require("../controllers/appointmentController");
const { protect } = require("../middleware/auth/authMiddleware");

router.post("/", protect, appointmentController.createAppointment);

router.put("/confirm/:id", appointmentController.confirmAppointment);

router.put("/payment/:id", appointmentController.makePayment);

router.get("/history", protect, appointmentController.getHistory);

module.exports = router;