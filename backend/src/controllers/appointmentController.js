const Appointment = require("../models/Appointment");
const mongoose = require("mongoose");

exports.createAppointment = async (req, res) => {
  try {
    const { expert, name, email, date, concern } = req.body;
    const userId = req.user?._id;

    if (!userId) {
      return res.status(401).json({ success: false, message: "Not authorized" });
    }

    if (!expert || !name || !email || !date || !concern) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const appointment = await Appointment.create({
      user: userId,
      expert,
      name,
      email,
      date,
      concern,
      status: "pending",
      paymentStatus: "pending",
    });

    res.status(201).json({ success: true, message: "Appointment created", appointment });
  } catch (err) {
    console.error("Error creating appointment:", err);
    res.status(500).json({ success: false, message: "Server error", err: err.message, stack: err.stack });
  }
};

exports.confirmAppointment = async (req, res) => {
  try {
    const { id } = req.params;

    const appointment = await Appointment.findByIdAndUpdate(
      id,
      { status: "confirmed" },
      { new: true }
    );

    if (!appointment) {
      return res.status(404).json({ message: "Appointment not found" });
    }

    res.json({ message: "Appointment confirmed", appointment });
  } catch (err) {
    console.error("Error confirming appointment:", err);
    res.status(500).json({ message: "Server error" });
  }
};


exports.makePayment = async (req, res) => {
  try {
    const { id } = req.params;
    const { paymentMethod } = req.body;
    const allowedMethods = ["card", "upi", "paypal"];

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, message: "Invalid appointment ID" });
    }

    if (!paymentMethod || !allowedMethods.includes(paymentMethod)) {
      return res.status(400).json({
        success: false,
        message: "Invalid payment method. Allowed values: card, upi, paypal",
      });
    }

    const existingAppointment = await Appointment.findById(id);

    if (!existingAppointment) {
      return res.status(404).json({ success: false, message: "Appointment not found" });
    }

    if (existingAppointment.paymentStatus === "completed") {
      return res.status(409).json({ success: false, message: "Payment already completed" });
    }

    const appointment = await Appointment.findByIdAndUpdate(
      id,
      {
        paymentStatus: "completed",
        status: "confirmed",
        paymentMethod,
        paidAt: new Date(),
      },
      { new: true }
    );

    res.json({ success: true, message: "Payment completed", appointment });
  } catch (err) {
    console.error("Error completing payment:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

exports.getHistory = async (req, res) => {
  try {
    const userId = req.user?._id;

    if (!userId) {
      return res.status(401).json({ success: false, message: "Not authorized" });
    }

    const appointments = await Appointment.find({ user: userId, paymentStatus: "completed" })
      .populate("expert", "name")
      .sort({ date: -1 });

    res.json(appointments);
  } catch (err) {
    console.error("Error fetching history:", err);
    res.status(500).json({ message: "Server error" });
  }
};