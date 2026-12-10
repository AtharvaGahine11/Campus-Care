const Complaint = require('../models/Complaint');

/**
 * GET /api/dashboard/student
 * Returns complaint statistics and recent submissions for the logged-in student.
 */
const getStudentDashboard = async (req, res, next) => {
  try {
    const studentId = req.user._id;

    const [total, pending, inProgress, resolved, recentComplaints] = await Promise.all([
      Complaint.countDocuments({ submittedBy: studentId }),
      Complaint.countDocuments({
        submittedBy: studentId,
        status: { $in: ['Submitted', 'Under Review'] },
      }),
      Complaint.countDocuments({ submittedBy: studentId, status: 'In Progress' }),
      Complaint.countDocuments({ submittedBy: studentId, status: 'Resolved' }),
      Complaint.find({ submittedBy: studentId })
        .sort({ createdAt: -1 })
        .limit(5),
    ]);

    return res.status(200).json({
      success: true,
      stats: { total, pending, inProgress, resolved },
      recentComplaints,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/dashboard/admin
 * Returns campus-wide complaint analytics, category/status distributions, and recent submissions.
 */
const getAdminDashboard = async (req, res, next) => {
  try {
    const [
      total,
      pending,
      inProgress,
      resolved,
      urgent,
      categoryDistribution,
      statusDistribution,
      recentComplaints,
    ] = await Promise.all([
      Complaint.countDocuments(),
      Complaint.countDocuments({ status: { $in: ['Submitted', 'Under Review'] } }),
      Complaint.countDocuments({ status: 'In Progress' }),
      Complaint.countDocuments({ status: 'Resolved' }),
      Complaint.countDocuments({ priority: { $in: ['Urgent', 'High'] } }),
      Complaint.aggregate([
        { $group: { _id: '$category', count: { $sum: 1 } } },
        { $project: { _id: 0, category: '$_id', count: 1 } },
        { $sort: { count: -1 } },
      ]),
      Complaint.aggregate([
        { $group: { _id: '$status', count: { $sum: 1 } } },
        { $project: { _id: 0, status: '$_id', count: 1 } },
      ]),
      Complaint.find()
        .populate('submittedBy', 'name email studentId department')
        .sort({ createdAt: -1 })
        .limit(5),
    ]);

    return res.status(200).json({
      success: true,
      stats: { total, pending, inProgress, resolved, urgent },
      categoryDistribution,
      statusDistribution,
      recentComplaints,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getStudentDashboard, getAdminDashboard };
