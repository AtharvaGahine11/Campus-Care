const mongoose = require('mongoose');
const Complaint = require('../models/Complaint');
const generateComplaintId = require('../utils/generateComplaintId');

/**
 * POST /api/complaints
 * Creates a new complaint owned by the authenticated student.
 */
const createComplaint = async (req, res, next) => {
  try {
    const { title, description, category, priority } = req.body;

    let complaintId = generateComplaintId();
    // Ensure uniqueness in the rare case of a collision
    while (await Complaint.exists({ complaintId })) {
      complaintId = generateComplaintId();
    }

    const complaint = await Complaint.create({
      complaintId,
      title: title.trim(),
      description: description.trim(),
      category,
      priority: priority || 'Medium',
      status: 'Submitted',
      submittedBy: req.user._id,
      statusHistory: [
        {
          status: 'Submitted',
          note: 'Complaint submitted by student',
          updatedBy: req.user._id,
          updatedAt: new Date(),
        },
      ],
    });

    await complaint.populate('submittedBy', 'name email studentId department');

    return res.status(201).json({
      success: true,
      message: 'Complaint submitted successfully.',
      complaint,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/complaints
 * Students receive only their own complaints. Admins receive all complaints with optional filters.
 */
const getComplaints = async (req, res, next) => {
  try {
    const { search, category, status, priority } = req.query;
    const filter = {};

    if (req.user.role !== 'admin') {
      filter.submittedBy = req.user._id;
    }

    if (category && category !== 'All') {
      filter.category = category;
    }
    if (status && status !== 'All') {
      filter.status = status;
    }
    if (priority && priority !== 'All') {
      filter.priority = priority;
    }
    if (search && search.trim()) {
      const regex = new RegExp(search.trim(), 'i');
      filter.$or = [{ title: regex }, { complaintId: regex }, { description: regex }];
    }

    const complaints = await Complaint.find(filter)
      .populate('submittedBy', 'name email studentId department')
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: complaints.length,
      complaints,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/complaints/:id
 * Returns a single complaint. Enforces student ownership unless user is admin.
 */
const getComplaintById = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, message: 'Invalid complaint ID.' });
    }

    const complaint = await Complaint.findById(id).populate(
      'submittedBy',
      'name email studentId department'
    );

    if (!complaint) {
      return res.status(404).json({ success: false, message: 'Complaint not found.' });
    }

    const isOwner = complaint.submittedBy._id.toString() === req.user._id.toString();
    if (req.user.role !== 'admin' && !isOwner) {
      return res.status(403).json({
        success: false,
        message: 'Forbidden: You can only view your own complaints.',
      });
    }

    return res.status(200).json({
      success: true,
      complaint,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * PATCH /api/complaints/:id/status
 * Admin only: updates complaint status, optional priority, and optional remarks, appending to statusHistory.
 */
const updateComplaintStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status, priority, adminRemarks, note } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, message: 'Invalid complaint ID.' });
    }

    const complaint = await Complaint.findById(id);
    if (!complaint) {
      return res.status(404).json({ success: false, message: 'Complaint not found.' });
    }

    const statusChanged = status && status !== complaint.status;
    if (status) {
      complaint.status = status;
    }
    if (priority) {
      complaint.priority = priority;
    }
    if (typeof adminRemarks === 'string') {
      complaint.adminRemarks = adminRemarks.trim();
    }

    if (statusChanged || note) {
      complaint.statusHistory.push({
        status: complaint.status,
        note: note || `Status updated to ${complaint.status}`,
        updatedBy: req.user._id,
        updatedAt: new Date(),
      });
    }

    await complaint.save();
    await complaint.populate('submittedBy', 'name email studentId department');

    return res.status(200).json({
      success: true,
      message: 'Complaint updated successfully.',
      complaint,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * PATCH /api/complaints/:id/remarks
 * Admin only: updates administrative remarks on a complaint.
 */
const updateComplaintRemarks = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { adminRemarks } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, message: 'Invalid complaint ID.' });
    }

    const complaint = await Complaint.findByIdAndUpdate(
      id,
      { adminRemarks: (adminRemarks || '').trim() },
      { new: true, runValidators: true }
    ).populate('submittedBy', 'name email studentId department');

    if (!complaint) {
      return res.status(404).json({ success: false, message: 'Complaint not found.' });
    }

    return res.status(200).json({
      success: true,
      message: 'Remarks updated successfully.',
      complaint,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * DELETE /api/complaints/:id
 * Admin only: deletes a complaint.
 */
const deleteComplaint = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, message: 'Invalid complaint ID.' });
    }

    const complaint = await Complaint.findByIdAndDelete(id);
    if (!complaint) {
      return res.status(404).json({ success: false, message: 'Complaint not found.' });
    }

    return res.status(200).json({
      success: true,
      message: 'Complaint deleted successfully.',
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createComplaint,
  getComplaints,
  getComplaintById,
  updateComplaintStatus,
  updateComplaintRemarks,
  deleteComplaint,
};
