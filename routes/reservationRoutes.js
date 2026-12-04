
const express = require("express");
const router = express.Router();

const {
  createReservation,
  getMyReservations,
  cancelReservation,
} = require("../controllers/reservationController");

const authMiddleware = require("../middleware/authMiddleware");

// Create reservation
router.post("/", authMiddleware, createReservation);

// Get logged-in user's reservations
router.get("/my-reservations", authMiddleware, getMyReservations);

// Cancel reservation
router.delete("/:reservationId", authMiddleware, cancelReservation);

module.exports = router;
