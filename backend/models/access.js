import mongoose from "mongoose";

const accessRequestSchema = new mongoose.Schema(
  {
    complaintId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Complaint",
      required: true,
    },

    requestedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true, // Police
    },

    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true, // Citizen (complaint owner)
    },

    status: {
      type: String,
      enum: ["PENDING", "APPROVED", "DENIED"],
      default: "PENDING",
    },

    decidedAt: {
      type: Date,
    },
  },
  { timestamps: true }
);

export default mongoose.model("AccessRequest", accessRequestSchema);
