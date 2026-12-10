const crypto = require('crypto');

/**
 * Generates a unique, human-readable CampusCare complaint reference ID.
 * Example: CC-2026-4819
 */
const generateComplaintId = () => {
  const year = new Date().getFullYear();
  const suffix = crypto.randomInt(1000, 9999);
  return `CC-${year}-${suffix}`;
};

module.exports = generateComplaintId;
