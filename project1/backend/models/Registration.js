const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Registration = sequelize.define('Registration', {
  teamName: {
    type: DataTypes.STRING, // Used for Hackathons
  },
  teamMembers: {
    type: DataTypes.JSON, // Array of strings (Emails or names of team members)
  },
  abstractUrl: {
    type: DataTypes.STRING, // Used for Paper Presentations (PDF generic URL/path)
  },
  status: {
    type: DataTypes.ENUM('Pending', 'Approved', 'Rejected'),
    defaultValue: 'Pending',
  }
  // eventId and studentId are automatically added by relationships in index.js
}, { timestamps: true });

module.exports = Registration;
