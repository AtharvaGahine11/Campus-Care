export const COMPLAINT_CATEGORIES = [
  'IT & Technical Support',
  'Academics',
  'Hostel',
  'Library',
  'Infrastructure',
  'Administration',
  'Other',
];

export const COMPLAINT_PRIORITIES = ['Low', 'Medium', 'High', 'Urgent'];

export const COMPLAINT_STATUSES = [
  'Submitted',
  'Under Review',
  'In Progress',
  'Resolved',
  'Rejected',
];

export const DEPARTMENTS = [
  'Computer Science & Engineering',
  'Information Technology',
  'Electronics & Telecommunication',
  'Mechanical Engineering',
  'Civil Engineering',
  'Business Administration',
  'Applied Sciences',
];

export const STATUS_STYLES = {
  Submitted: 'border-[var(--sky)] text-[var(--sky)] bg-[var(--sky)]/10',
  'Under Review': 'border-[var(--amber)] text-[var(--amber)] bg-[var(--amber)]/10',
  'In Progress': 'border-[var(--ember)] text-[var(--ember)] bg-[var(--ember)]/10',
  Resolved: 'border-[var(--sage)] text-[var(--sage)] bg-[var(--sage)]/10',
  Rejected: 'border-[var(--rose)] text-[var(--rose)] bg-[var(--rose)]/10',
};

export const PRIORITY_STYLES = {
  Low: 'border-[var(--muted)]/40 text-[var(--paper-dim)] bg-[var(--muted)]/10',
  Medium: 'border-[var(--sky)]/40 text-[var(--sky)] bg-[var(--sky)]/10',
  High: 'border-[var(--amber)]/40 text-[var(--amber)] bg-[var(--amber)]/10',
  Urgent: 'border-[var(--rose)]/45 text-[var(--rose)] bg-[var(--rose)]/12',
};

export const STATUS_EXPLANATIONS = {
  Submitted: 'Submitted: your ticket has been logged in the ledger with a reference ID.',
  'Under Review': 'Under Review: an administrator is checking the details and routing it.',
  'In Progress': 'In Progress: campus staff are actively working on the resolution.',
  Resolved: 'Resolved: the issue has been addressed and marked complete.',
  Rejected: 'Rejected: the request could not be processed; check admin remarks.',
};
