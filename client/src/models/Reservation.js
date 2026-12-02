
const mongoose = require("mongoose");

const reservationSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    book: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Book",
      required: true,
    },

    status: {
      type: String,
      enum: ["Pending", "Ready for Pickup", "Completed", "Cancelled"],
      default: "Pending",
    },

    reservedAt: {
      type: Date,
      default: Date.now,
    },

    readyAt: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true }
);

// Prevent multiple active reservations by the same user for the same book.
reservationSchema.index(
  { user: 1, book: 1 },
  {
    unique: true,
    partialFilterExpression: {
      status: { $in: ["Pending", "Ready for Pickup"] },
    },
  }
);

module.exports = mongoose.model("Reservation", reservationSchema);
