
const express = require("express");
const router = express.Router();

const {
    createComplaint,
    getAllComplaints,
    getComplaintById,
    updateComplaint,
    deleteComplaint
} = require("../controllers/complaint.controller");

// Create complaint
router.post("/", createComplaint);

// Get all complaints
router.get("/", getAllComplaints);

// Get single complaint
router.get("/:id", getComplaintById);

// Update complaint
router.put("/:id", updateComplaint);

// Delete complaint
router.delete("/:id", deleteComplaint);

module.exports = router;

