const { Event, User } = require('../models');

// @desc    Get all events (filtered by type/upcoming if query params provided)
// @route   GET /api/events
// @access  Public
exports.getEvents = async (req, res) => {
  try {
    const { type, upcoming } = req.query;
    let query = {};
    
    if (type) {
      query.eventType = type;
    }
    
    if (upcoming === 'true') {
      query.status = 'Upcoming';
    }

    const events = await Event.findAll({
      where: query,
      include: [{ model: User, as: 'organizer', attributes: ['id', 'name', 'email'] }]
    });
    
    // Alias id to _id in response for frontend compatibility
    const formattedEvents = events.map(e => ({ ...e.toJSON(), _id: e.id, organizer: { ...e.organizer?.toJSON(), _id: e.organizer?.id } }));
    res.json({ success: true, data: formattedEvents });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get single event
// @route   GET /api/events/:id
// @access  Public
exports.getEventById = async (req, res) => {
  try {
    const event = await Event.findByPk(req.params.id, {
      include: [{ model: User, as: 'organizer', attributes: ['id', 'name', 'email'] }]
    });
    if (!event) {
      return res.status(404).json({ success: false, message: 'Event not found' });
    }
    
    const formattedEvent = { ...event.toJSON(), _id: event.id, organizer: { ...event.organizer?.toJSON(), _id: event.organizer?.id } };
    res.json({ success: true, data: formattedEvent });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Create new event
// @route   POST /api/events
// @access  Private/Admin
exports.createEvent = async (req, res) => {
  try {
    const userId = req.user.id || req.user._id;
    req.body.organizerId = userId;
    const event = await Event.create(req.body);
    
    // Fetch it again to include organizer data if needed, or just return created
    const formattedEvent = { ...event.toJSON(), _id: event.id };
    res.status(201).json({ success: true, data: formattedEvent });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update event
// @route   PUT /api/events/:id
// @access  Private/Admin
exports.updateEvent = async (req, res) => {
  try {
    const event = await Event.findByPk(req.params.id);
    if (!event) {
      return res.status(404).json({ success: false, message: 'Event not found' });
    }
    
    await event.update(req.body);
    
    const formattedEvent = { ...event.toJSON(), _id: event.id };
    res.json({ success: true, data: formattedEvent });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete event
// @route   DELETE /api/events/:id
// @access  Private/Admin
exports.deleteEvent = async (req, res) => {
  try {
    const { Registration } = require('../models');
    const event = await Event.findByPk(req.params.id);
    if (!event) {
      return res.status(404).json({ success: false, message: 'Event not found' });
    }
    
    // Explicitly delete registrations first to be safe
    await Registration.destroy({ where: { eventId: req.params.id } });
    
    // Then delete the event
    await event.destroy();
    
    res.json({ success: true, message: 'Event and associated registrations removed' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
