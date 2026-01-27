import AccessRequest from "../models/access.js";
import Complaint from "../models/Complaint.js";

/**
 * Police → Request access to a complaint
 * POST /api/access/request
 */
export const requestAccess = async (req, res) => {
  try {
    const { complaintId } = req.body;

    // 🔥 FIX: find by custom complaintId, not _id
    const complaint = await Complaint.findOne({ complaintId });

    if (!complaint) {
      return res.status(404).json({ message: "Complaint not found" });
    }

    // Prevent duplicate pending request
    const existingRequest = await AccessRequest.findOne({
      complaintId: complaint._id,   // store ObjectId internally
      requestedBy: req.user.id,
      status: "PENDING",
    });

    if (existingRequest) {
      return res
        .status(400)
        .json({ message: "Access request already pending" });
    }

    const accessRequest = await AccessRequest.create({
      complaintId: complaint._id,    // Mongo ObjectId
      requestedBy: req.user.id,
      owner: complaint.createdBy,
    });

    res.status(201).json({
      message: "Access request sent successfully",
      requestId: accessRequest._id,
    });
  } catch (error) {
    console.error("Request access error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

/**
 * Citizen → Approve / Deny access
 * PATCH /api/access/requests/:id/approve
 * PATCH /api/access/requests/:id/deny
 */
export const decideAccess = async (req, res) => {
  try {
    const { id } = req.params;

    const decision = req.path.includes("approve")
      ? "APPROVED"
      : "DENIED";

    const accessRequest = await AccessRequest.findById(id);
    if (!accessRequest) {
      return res
        .status(404)
        .json({ message: "Access request not found" });
    }

    // Only complaint owner can decide
    if (accessRequest.owner.toString() !== req.user.id) {
      return res.status(403).json({ message: "Unauthorized action" });
    }

    accessRequest.status = decision;
    accessRequest.decidedAt = new Date();
    await accessRequest.save();

    res.json({
      message: `Access ${decision.toLowerCase()} successfully`,
      status: accessRequest.status,
    });
  } catch (error) {
    console.error("Decide access error:", error);
    res.status(500).json({ message: "Server error" });
  }
};
