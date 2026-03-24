const { sequelize } = require('../config/db');
const User = require('./User');
const Event = require('./Event');
const Registration = require('./Registration');

// User <-> Event (Organizer)
User.hasMany(Event, { foreignKey: 'organizerId', as: 'organizedEvents' });
Event.belongsTo(User, { foreignKey: 'organizerId', as: 'organizer' });

// User <-> Registration (Student)
User.hasMany(Registration, { foreignKey: 'studentId', as: 'registrations' });
Registration.belongsTo(User, { foreignKey: 'studentId', as: 'student' });

// Event <-> Registration
Event.hasMany(Registration, { foreignKey: 'eventId', as: 'registrations', onDelete: 'CASCADE', hooks: true });
Registration.belongsTo(Event, { foreignKey: 'eventId', as: 'event' });

module.exports = {
  sequelize,
  User,
  Event,
  Registration
};
