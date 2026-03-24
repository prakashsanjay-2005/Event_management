const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Event = sequelize.define('Event', {
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  eventType: {
    type: DataTypes.ENUM('Hackathon', 'Workshop', 'Paper Presentation', 'Seminar'),
    allowNull: false,
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
  dateTime: {
    type: DataTypes.DATE,
    allowNull: false,
  },
  venue: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  teamSize: {
    type: DataTypes.INTEGER,
    defaultValue: 1, // 1 for individual events, >1 for hackathons
  },
  registrationDeadline: {
    type: DataTypes.DATE,
    allowNull: false,
  },
  bannerImage: {
    type: DataTypes.STRING,
    defaultValue: 'default-banner.jpg',
  },
  status: {
    type: DataTypes.ENUM('Upcoming', 'Ongoing', 'Completed', 'Canceled'),
    defaultValue: 'Upcoming',
  }
  // organizerId is automatically added by the association in index.js
}, { timestamps: true });

module.exports = Event;
