const { Registration, Event, User } = require('../models');

// @desc    Register for event
// @route   POST /api/registrations
// @access  Private
exports.registerForEvent = async (req, res) => {
  try {
    const { event, teamName, teamMembers } = req.body;
    const studentId = req.user.id || req.user._id;
    
    // Check if event exists
    const eventObj = await Event.findByPk(event);
    if (!eventObj) {
      return res.status(404).json({ success: false, message: 'Event not found' });
    }

    // Check if already registered
    const existingReg = await Registration.findOne({ where: { eventId: event, studentId } });
    if (existingReg) {
      return res.status(400).json({ success: false, message: 'Already registered for this event' });
    }

    // Prepare registration data
    const regData = {
      eventId: event,
      studentId: studentId,
      teamName,
    };
    
    // Handle abstract upload
    if (req.file) {
      regData.abstractUrl = req.file.path; // Store generic local path
    }

    // Handle team members list
    if (teamMembers) {
        try {
            regData.teamMembers = JSON.parse(teamMembers);
        } catch(e) {
            regData.teamMembers = Array.isArray(teamMembers) ? teamMembers : [teamMembers];
        }
    }

    const registration = await Registration.create(regData);
    
    const formattedReg = { ...registration.toJSON(), _id: registration.id, event: registration.eventId, student: registration.studentId };
    res.status(201).json({ success: true, data: formattedReg });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get logged in user's registrations
// @route   GET /api/registrations/myregistrations
// @access  Private
exports.getMyRegistrations = async (req, res) => {
  try {
    const studentId = req.user.id || req.user._id;
    const registrations = await Registration.findAll({ 
      where: { studentId },
      include: [{ model: Event, as: 'event', required: true }] 
    });
    
    const formatted = registrations.map(r => ({ ...r.toJSON(), _id: r.id, event: { ...r.event?.toJSON(), _id: r.event?.id } }));
    res.json({ success: true, data: formatted });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get all registrations (Admin)
// @route   GET /api/registrations
// @access  Private/Admin
exports.getAllRegistrations = async (req, res) => {
  try {
    // Optional filtering by event ID
    const query = req.query.eventId ? { eventId: req.query.eventId } : {};
    
    const registrations = await Registration.findAll({
      where: query,
      include: [
        { model: User, as: 'student', attributes: ['id', 'name', 'email', 'college', 'department'] },
        { model: Event, as: 'event', attributes: ['id', 'name', 'eventType'], required: true }
      ]
    });
      
    const formatted = registrations.map(r => ({ ...r.toJSON(), _id: r.id, student: { ...r.student?.toJSON(), _id: r.student?.id }, event: { ...r.event?.toJSON(), _id: r.event?.id } }));
    res.json({ success: true, data: formatted });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update registration status
// @route   PUT /api/registrations/:id/status
// @access  Private/Admin
exports.updateRegistrationStatus = async (req, res) => {
  try {
    const registration = await Registration.findByPk(req.params.id);
    if (!registration) {
      return res.status(404).json({ success: false, message: 'Registration not found' });
    }
    
    registration.status = req.body.status;
    await registration.save();
    
    res.json({ success: true, data: { ...registration.toJSON(), _id: registration.id } });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
// @desc    Delete registration (Admin)
// @route   DELETE /api/registrations/:id
// @access  Private/Admin
exports.deleteRegistration = async (req, res) => {
  try {
    console.log('Admin attempting to delete registration with ID:', req.params.id);
    const registration = await Registration.findByPk(req.params.id);
    if (!registration) {
      console.log('Registration not found:', req.params.id);
      return res.status(404).json({ success: false, message: 'Registration not found' });
    }
    
    await registration.destroy();
    console.log('Registration deleted successfully:', req.params.id);
    
    res.json({ success: true, message: 'Registration removed' });
  } catch (error) {
    console.error('Error deleting registration:', error.message);
    res.status(500).json({ success: false, message: error.message });
  }
};
