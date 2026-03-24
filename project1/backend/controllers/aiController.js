const { Event } = require('../models');

exports.chat = async (req, res) => {
  try {
    const { message } = req.body;
    
    // Fetch events for context
    const events = await Event.findAll();
    const eventList = events.map(e => {
      const date = new Date(e.dateTime);
      const formattedDate = date.toLocaleDateString('en-IN', { 
        weekday: 'short', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' 
      });
      return `\n• ${e.name} (${e.eventType}) - ${formattedDate}`;
    }).join('');

    let response = "";
    const msg = message.toLowerCase();

    // Check for specific event mentions (name or type)
    const mentionedEvent = events.find(e => 
      msg.includes(e.name.toLowerCase()) || 
      msg.includes(e.eventType.toLowerCase())
    );

    if (msg.includes('hello') || msg.includes('hi')) {
      response = "Hello! I'm your NexusEvents assistant. How can I help you today?";
    } else if (mentionedEvent) {
      const date = new Date(mentionedEvent.dateTime);
      const formattedDate = date.toLocaleDateString('en-IN', { 
        weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', hour: 'numeric', minute: '2-digit' 
      });
      response = `Here are the details for ${mentionedEvent.name}:\n\n` +
                 `📝 Description: ${mentionedEvent.description}\n` +
                 `📂 Type: ${mentionedEvent.eventType}\n` +
                 `📍 Venue: ${mentionedEvent.venue}\n` +
                 `⏰ Time: ${formattedDate}\n` + 
                 `👥 Team Size: ${mentionedEvent.teamSize > 1 ? `Up to ${mentionedEvent.teamSize} members` : 'Individual'}\n\n` +
                 `Would you like to register for this event?`;
    } else if (msg.includes('event') || msg.includes('happening')) {
      response = events.length > 0 
        ? `We have several exciting events:${eventList}\n\nWhich one interests you?`
        : "Currently, there are no upcoming events. Check back soon!";
    } else if (msg.includes('register')) {
      response = "To register, just click on the 'Register Now' button on any event card. Make sure you're logged in!";
    } else {
      response = "I'm not sure I understand. I can tell you about our events or how to register. Try asking 'What events are happening?' or type an event name like 'Hackathon'.";
    }

    res.json({ success: true, response });
  } catch (error) {
    console.error('AI Chat Error:', error.stack || error);
    res.status(500).json({ success: false, message: 'Server error in AI assistant', detail: error.message });
  }
};
