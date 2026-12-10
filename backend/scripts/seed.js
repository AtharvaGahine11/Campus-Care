const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../.env') });

const mongoose = require('mongoose');
const connectDB = require('../config/db');
const User = require('../models/User');
const Complaint = require('../models/Complaint');

/**
 * Deterministic local development seed script.
 * Creates a default Student and Admin account plus sample complaints if none exist.
 * Safe to run multiple times (idempotent).
 */
const seedDatabase = async () => {
  try {
    await connectDB();

    let student = await User.findOne({ email: 'student@campuscare.edu' });
    if (!student) {
      student = await User.create({
        name: 'Aarav Sharma',
        email: 'student@campuscare.edu',
        studentId: 'STU2026001',
        department: 'Computer Science & Engineering',
        password: process.env.SEED_STUDENT_PASSWORD || 'Student@123',
        role: 'student',
      });
      console.log('Seeded student account: student@campuscare.edu');
    } else {
      console.log('Student account already exists: student@campuscare.edu');
    }

    let admin = await User.findOne({ email: 'admin@campuscare.edu' });
    if (!admin) {
      admin = await User.create({
        name: 'Campus Administrator',
        email: 'admin@campuscare.edu',
        studentId: 'STAFF001',
        department: 'Campus Operations',
        password: process.env.SEED_ADMIN_PASSWORD || 'Admin@123',
        role: 'admin',
      });
      console.log('Seeded admin account: admin@campuscare.edu');
    } else {
      console.log('Admin account already exists: admin@campuscare.edu');
    }

    const existingComplaints = await Complaint.countDocuments();
    if (existingComplaints === 0) {
      await Complaint.insertMany([
        {
          complaintId: 'CC-2026-1001',
          title: 'Campus Wi-Fi dropping in Block B Hostel',
          description:
            'Wi-Fi disconnects every 15 minutes on the 3rd floor of Block B Hostel, making online lab submissions difficult.',
          category: 'IT & Technical Support',
          priority: 'High',
          status: 'In Progress',
          submittedBy: student._id,
          adminRemarks: 'Network team inspected the 3rd-floor access point; replacement router scheduled.',
          statusHistory: [
            { status: 'Submitted', note: 'Complaint submitted by student', updatedBy: student._id },
            { status: 'Under Review', note: 'Assigned to IT Infrastructure team', updatedBy: admin._id },
            { status: 'In Progress', note: 'Access point diagnostics started', updatedBy: admin._id },
          ],
        },
        {
          complaintId: 'CC-2026-1002',
          title: 'Projector flickering in Seminar Hall 2',
          description:
            'The HDMI port and projector lamp in Seminar Hall 2 flicker continuously during morning lectures.',
          category: 'Infrastructure',
          priority: 'Medium',
          status: 'Resolved',
          submittedBy: student._id,
          adminRemarks: 'Replaced faulty HDMI cable and recalibrated projector.',
          statusHistory: [
            { status: 'Submitted', note: 'Complaint submitted by student', updatedBy: student._id },
            { status: 'Resolved', note: 'Hardware replaced and verified', updatedBy: admin._id },
          ],
        },
        {
          complaintId: 'CC-2026-1003',
          title: 'Water cooler not cooling on Library 2nd Floor',
          description:
            'The drinking water dispenser near the reference section has been dispensing warm water since yesterday.',
          category: 'Library',
          priority: 'Urgent',
          status: 'Under Review',
          submittedBy: student._id,
          adminRemarks: 'Maintenance request logged with facilities.',
          statusHistory: [
            { status: 'Submitted', note: 'Complaint submitted by student', updatedBy: student._id },
            { status: 'Under Review', note: 'Escalated to maintenance supervisor', updatedBy: admin._id },
          ],
        },
        {
          complaintId: 'CC-2026-1004',
          title: 'Bonafide certificate processing delay',
          description:
            'Applied for a bonafide certificate for internship verification 10 days ago, still awaiting signature.',
          category: 'Administration',
          priority: 'Low',
          status: 'Submitted',
          submittedBy: student._id,
          adminRemarks: '',
          statusHistory: [
            { status: 'Submitted', note: 'Complaint submitted by student', updatedBy: student._id },
          ],
        },
      ]);
      console.log('Seeded 4 sample complaints.');
    } else {
      console.log(`Skipped complaint seeding (${existingComplaints} complaints already exist).`);
    }

    await mongoose.connection.close();
    console.log('Seed completed cleanly.');
    process.exit(0);
  } catch (error) {
    console.error(`Seed error: ${error.message}`);
    process.exit(1);
  }
};

seedDatabase();
