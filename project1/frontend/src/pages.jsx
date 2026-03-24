import React, { useState, useEffect, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import api from './api';
import { AuthContext } from './context';
import { EventCard, RegistrationModal } from './components';
import { Plus, Users, FileText, Check, X, Sparkles, ArrowRight, Calendar, XCircle, Trash2 } from 'lucide-react';
import { format } from 'date-fns';

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.3, ease: 'easeIn' } }
};

const PageWrapper = ({ children, className = "" }) => (
  <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit" className={`w-full ${className}`}>
    {children}
  </motion.div>
);

export const Home = () => {
  return (
    <PageWrapper>
      <div className="relative isolate px-6 lg:px-8 min-h-[92vh] flex items-center justify-center overflow-hidden bg-slate-50">
        {/* Animated Background Elements - High Performance Blobs */}
        <div className="vibrant-glow top-[-10%] left-[-10%] w-[500px] h-[500px] bg-brand-400/40 animate-blob"></div>
        <div className="vibrant-glow top-[20%] right-[-10%] w-[600px] h-[600px] bg-accent-400/30 animate-blob animation-delay-2000"></div>
        <div className="vibrant-glow bottom-[-20%] left-[20%] w-[700px] h-[700px] bg-royal-500/30 animate-blob animation-delay-4000"></div>
        
        {/* Subtle Mesh Gradient Overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_0%,_rgba(255,255,255,0.4)_100%)] pointer-events-none"></div>

        <div className="mx-auto max-w-5xl py-32 sm:py-48 lg:py-56 text-center relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: "easeOut" }}
            className="mb-10 flex justify-center"
          >
            <span className="relative rounded-full px-6 py-2 text-sm leading-6 text-brand-700 ring-1 ring-brand-200/50 hover:ring-brand-400/50 bg-white/60 backdrop-blur-xl font-bold tracking-wider flex items-center gap-2 cursor-pointer transition-all hover:scale-105 shadow-sm">
              <Sparkles className="h-4 w-4 text-accent-500" /> <span className="uppercase font-extrabold text-[10px]">Announcing</span> Next-Gen Event Platform
            </span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.1 }}
            className="text-6xl font-black tracking-tight text-slate-950 sm:text-8xl lg:text-9xl mb-8 leading-[1.1]"
          >
            Elevate Your <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-600 via-royal-500 to-accent-500 drop-shadow-sm">College Experience</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-10 text-xl sm:text-2xl leading-relaxed text-slate-600 max-w-3xl mx-auto font-medium"
          >
            Discover, register, and manage your participation in <span className="text-slate-950 font-bold underline decoration-brand-400/30 decoration-4">Hackathons</span>, <span className="text-slate-950 font-bold underline decoration-accent-400/30 decoration-4">Workshops</span>, and more.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-16 flex flex-col sm:flex-row items-center justify-center gap-6"
          >
            <Link to="/events" className="btn-primary group !px-10 !py-5 text-xl">
              <span>Get Started</span> <ArrowRight className="h-6 w-6 group-hover:translate-x-1.5 transition-transform" />
            </Link>
            <Link to="/login" className="btn-secondary !px-10 !py-5 text-xl">
              Learn More
            </Link>
          </motion.div>
        </div>
      </div>
    </PageWrapper>
  );
};

export const Login = () => {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    const success = await login(email, password);
    setIsLoading(false);
    if (success) {
      navigate('/dashboard');
    } else {
      setError('Invalid credentials');
    }
  };

  return (
    <PageWrapper className="min-h-[85vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <motion.div 
        initial={{ opacity: 0, y: 40, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: "spring", duration: 0.6 }}
        className="max-w-md w-full space-y-8 glass-panel p-8 sm:p-10 rounded-3xl relative z-10"
      >
        <div className="text-center">
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.2, type: "spring" }} className="mx-auto w-16 h-16 bg-brand-100 rounded-2xl flex items-center justify-center mb-6 shadow-inner transform rotate-12">
            <Users className="h-8 w-8 text-brand-600 -rotate-12" />
          </motion.div>
          <h2 className="text-3xl font-bold text-gray-900 tracking-tight">Welcome Back</h2>
          <p className="mt-2 text-sm text-gray-500 font-medium">Log in to manage your events and registrations</p>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          {error && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="text-red-500 text-sm font-medium text-center bg-red-50/80 border border-red-100 py-3 rounded-xl flex items-center justify-center">
              <XCircle className="h-4 w-4 mr-2" /> {error}
            </motion.div>
          )}
          <div className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-gray-700 ml-1 mb-1">Email address</label>
              <input type="email" required className="input-field" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 ml-1 mb-1">Password</label>
              <input type="password" required className="input-field" value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" />
            </div>
          </div>
          <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} type="submit" disabled={isLoading} className="w-full btn-primary text-lg py-3 flex justify-center shadow-brand-500/40">
            {isLoading ? 'Signing In...' : 'Sign In'}
          </motion.button>
          
          <div className="text-center mt-6">
            <p className="text-sm text-gray-500 font-medium">Don't have an account? <Link to="/signup" className="text-brand-600 hover:text-brand-500 hover:underline">Sign up</Link></p>
          </div>
        </form>
      </motion.div>
    </PageWrapper>
  );
};

export const Signup = () => {
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'student' });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    const success = await register(formData);
    setIsLoading(false);
    if (success) navigate('/dashboard');
    else setError('Registration failed. Email might already exist.');
  };

  return (
    <PageWrapper className="min-h-[85vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <motion.div 
        initial={{ opacity: 0, y: 40, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: "spring", duration: 0.6 }}
        className="max-w-md w-full space-y-8 glass-panel p-8 sm:p-10 rounded-3xl relative z-10"
      >
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900 tracking-tight">Create Account</h2>
          <p className="mt-2 text-sm text-gray-500 font-medium">Join us and access premium college events</p>
        </div>
        <form className="space-y-5 mt-8" onSubmit={handleSubmit}>
          {error && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-red-500 text-sm font-medium text-center bg-red-50/80 border border-red-100 py-3 rounded-xl flex items-center justify-center">
              <XCircle className="h-4 w-4 mr-2" /> {error}
            </motion.div>
          )}
          <div>
            <label className="block text-sm font-semibold text-gray-700 ml-1 mb-1">Full Name</label>
            <input type="text" required className="input-field" onChange={e => setFormData({...formData, name: e.target.value})} placeholder="John Doe" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 ml-1 mb-1">Email address</label>
            <input type="email" required className="input-field" onChange={e => setFormData({...formData, email: e.target.value})} placeholder="you@example.com" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 ml-1 mb-1">Password</label>
            <input type="password" required className="input-field" onChange={e => setFormData({...formData, password: e.target.value})} placeholder="Create a strong password" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 ml-1 mb-1">Role</label>
            <select className="input-field" onChange={e => setFormData({...formData, role: e.target.value})}>
              <option value="student">Student Attendee</option>
              <option value="admin">Admin / Organizer</option>
            </select>
          </div>
          <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} type="submit" disabled={isLoading} className="w-full btn-primary text-lg py-3 mt-4 flex justify-center shadow-brand-500/40">
            {isLoading ? 'Creating Account...' : 'Sign Up Free'}
          </motion.button>
          
          <div className="text-center mt-6">
            <p className="text-sm text-gray-500 font-medium">Already have an account? <Link to="/login" className="text-brand-600 hover:text-brand-500 hover:underline">Log in</Link></p>
          </div>
        </form>
      </motion.div>
    </PageWrapper>
  );
};

export const Events = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const res = await api.get('/events?upcoming=true');
        setEvents(res.data.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchEvents();
  }, []);

  const handleRegisterClick = (event) => {
    if (!user) {
      navigate('/login');
      return;
    }
    setSelectedEvent(event);
  };

  if (loading) return (
    <div className="min-h-[70vh] flex justify-center items-center">
      <div className="flex flex-col items-center">
        <div className="w-12 h-12 border-4 border-brand-200 border-t-brand-600 rounded-full animate-spin mb-4"></div>
        <p className="text-lg font-medium text-gray-600 animate-pulse">Loading amazing events...</p>
      </div>
    </div>
  );

  return (
    <PageWrapper className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-12 text-center">
        <h1 className="text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">Upcoming Events</h1>
        <p className="mt-4 text-lg text-slate-500 max-w-2xl mx-auto">Explore and register for the latest hackathons, seminars, and workshops.</p>
      </motion.div>
      
      {events.length === 0 ? (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass-panel text-center py-20 rounded-3xl">
          <Calendar className="h-16 w-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-gray-500">No events found</h3>
          <p className="text-gray-400 mt-2">Check back soon for upcoming opportunities.</p>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 py-4">
          {events.map((event, index) => (
            <EventCard key={event._id} event={event} onRegisterClick={handleRegisterClick} delay={index} />
          ))}
        </div>
      )}

      <RegistrationModal 
        event={selectedEvent} 
        isOpen={!!selectedEvent} 
        onClose={() => setSelectedEvent(null)} 
      />
    </PageWrapper>
  );
};

export const StudentDashboard = () => {
  const [registrations, setRegistrations] = useState([]);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    const fetchMyRegs = async () => {
      try {
        const res = await api.get('/registrations/myregistrations');
        // Filter out registrations whose events have been deleted (safety check)
        const validRegs = res.data.data.filter(reg => reg.event !== null && reg.event !== undefined);
        setRegistrations(validRegs);
      } catch (err) {
        console.error(err);
      }
    };
    fetchMyRegs();
  }, []);

  return (
    <PageWrapper className="max-w-7xl mx-auto px-4 py-12 lg:py-16">
      <motion.div 
        initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
        className="mb-10 flex items-center space-x-6 glass-panel p-6 rounded-3xl border-brand-100/50"
      >
        <div className="bg-gradient-to-br from-brand-100 to-accent-100 p-5 rounded-2xl shadow-inner border border-white">
          <Users className="h-10 w-10 text-brand-600" />
        </div>
        <div>
          <h1 className="text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">Student Dashboard</h1>
          <p className="text-gray-500 font-medium text-lg mt-1">Welcome back, <span className="text-brand-600">{user?.name}</span></p>
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
        className="glass-panel rounded-3xl overflow-hidden"
      >
        <div className="px-8 py-6 border-b border-gray-100/50 bg-white/40 flex justify-between items-center">
          <h2 className="text-xl font-bold text-slate-800">My Registrations</h2>
          <span className="bg-brand-100 text-brand-700 py-1 px-4 rounded-full text-sm font-bold shadow-sm">{registrations.length} Total</span>
        </div>
        <div className="divide-y divide-gray-100/60 p-2">
          {registrations.length === 0 ? (
            <div className="p-12 text-center text-gray-500 font-medium text-lg">You haven't registered for any events yet.</div>
          ) : (
            registrations.map((reg, index) => (
              <motion.div 
                initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 * index }}
                key={reg._id} 
                className="p-6 m-2 rounded-2xl hover:bg-white/60 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-6 border border-transparent hover:border-gray-100 shadow-sm hover:shadow-md"
              >
                <div>
                  <h3 className="font-bold text-xl text-brand-700">{reg.event?.name}</h3>
                  <p className="text-sm text-gray-500 flex items-center gap-2 mt-2">
                    <span className="bg-brand-50 border border-brand-100 px-3 py-1 rounded-md font-semibold text-xs tracking-wide">{reg.event?.eventType}</span>
                  </p>
                  {reg.teamName && <p className="text-sm text-gray-600 mt-3 font-medium"><span className="text-gray-400">Team:</span> {reg.teamName}</p>}
                </div>
                <div className="flex flex-col items-end gap-3">
                  <span className={`px-5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider shadow-sm border
                    ${reg.status === 'Approved' ? 'bg-green-50 text-green-700 border-green-200' : 
                      reg.status === 'Rejected' ? 'bg-red-50 text-red-700 border-red-200' : 'bg-yellow-50 text-yellow-700 border-yellow-200'}`}>
                    • {reg.status}
                  </span>
                  {reg.abstractUrl && (
                    <a href={`http://localhost:5000/${reg.abstractUrl}`} target="_blank" rel="noreferrer" className="text-sm font-medium text-brand-600 hover:text-brand-800 bg-brand-50 hover:bg-brand-100 px-4 py-2 rounded-lg transition-colors flex items-center shadow-sm">
                      <FileText className="h-4 w-4 mr-2" /> View Abstract
                    </a>
                  )}
                </div>
              </motion.div>
            ))
          )}
        </div>
      </motion.div>
    </PageWrapper>
  );
};

export const AdminDashboard = () => {
  const [registrations, setRegistrations] = useState([]);
  const [events, setEvents] = useState([]);
  const [showEventForm, setShowEventForm] = useState(false);
  const [newEvent, setNewEvent] = useState({ name: '', eventType: 'Hackathon', description: '', dateTime: '', venue: '', registrationDeadline: '' });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [regRes, evtRes] = await Promise.all([
        api.get('/registrations'),
        api.get('/events')
      ]);
      // Filter out orphaned registrations for UI consistency
      const validRegs = regRes.data.data.filter(reg => reg.event !== null && reg.event !== undefined);
      setRegistrations(validRegs);
      setEvents(evtRes.data.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleCreateEvent = async (e) => {
    e.preventDefault();
    try {
      await api.post('/events', newEvent);
      setShowEventForm(false);
      fetchData();
      setNewEvent({ name: '', eventType: 'Hackathon', description: '', dateTime: '', venue: '', registrationDeadline: '' });
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteEvent = async (id) => {
    if (window.confirm('PERMANENTLY DELETE this event? This cannot be undone.')) {
      try {
        await api.delete(`/events/${id}`);
        fetchData();
      } catch (err) {
        console.error(err);
      }
    }
  };

  const handleDeleteRegistration = async (id) => {
    if (window.confirm('Delete this registration? This cannot be undone.')) {
      try {
        await api.delete(`/registrations/${id}`);
        fetchData();
      } catch (err) {
        console.error(err);
      }
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await api.put(`/registrations/${id}/status`, { status });
      fetchData();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <PageWrapper className="max-w-7xl mx-auto px-4 py-12 lg:py-16">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-6 glass-panel p-6 rounded-3xl border-brand-100/50">
        <div>
          <h1 className="text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">Admin Dashboard</h1>
          <p className="text-gray-500 font-medium text-lg mt-1">Manage events and review student registrations</p>
        </div>
        <motion.button 
          whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
          onClick={() => setShowEventForm(!showEventForm)} 
          className="btn-primary flex items-center whitespace-nowrap shadow-brand-500/30"
        >
          {showEventForm ? <X className="mr-2 h-5 w-5" /> : <Plus className="mr-2 h-5 w-5" />}
          {showEventForm ? 'Close Editor' : 'Create New Event'}
        </motion.button>
      </motion.div>

      {showEventForm && (
        <motion.div 
          initial={{ opacity: 0, height: 0, scale: 0.95 }} 
          animate={{ opacity: 1, height: 'auto', scale: 1 }} 
          exit={{ opacity: 0, height: 0, scale: 0.95 }}
          className="glass-panel p-8 rounded-3xl border-brand-200 mb-10 shadow-xl overflow-hidden"
        >
          <div className="flex items-center mb-6">
            <div className="h-8 w-1 bg-brand-500 rounded-full mr-3"></div>
            <h2 className="text-2xl font-bold text-gray-800">Event Details</h2>
          </div>
          <form className="grid grid-cols-1 md:grid-cols-2 gap-6" onSubmit={handleCreateEvent}>
            <div>
              <label className="block text-sm font-semibold text-gray-700 ml-1 mb-1">Event Name</label>
              <input type="text" required className="input-field" value={newEvent.name} onChange={e => setNewEvent({...newEvent, name: e.target.value})} placeholder="e.g. AI Hackathon 2026" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 ml-1 mb-1">Type</label>
              <select className="input-field" value={newEvent.eventType} onChange={e => setNewEvent({...newEvent, eventType: e.target.value})}>
                <option value="Hackathon">Hackathon</option>
                <option value="Workshop">Workshop</option>
                <option value="Paper Presentation">Paper Presentation</option>
                <option value="Seminar">Seminar</option>
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-gray-700 ml-1 mb-1">Description</label>
              <textarea required className="input-field resize-none" rows="3" value={newEvent.description} onChange={e => setNewEvent({...newEvent, description: e.target.value})} placeholder="Describe the event..."></textarea>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 ml-1 mb-1">Date & Time</label>
              <input type="datetime-local" required className="input-field" value={newEvent.dateTime} onChange={e => setNewEvent({...newEvent, dateTime: e.target.value})} />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 ml-1 mb-1">Registration Deadline</label>
              <input type="datetime-local" required className="input-field" value={newEvent.registrationDeadline} onChange={e => setNewEvent({...newEvent, registrationDeadline: e.target.value})} />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-gray-700 ml-1 mb-1">Venue Location</label>
              <input type="text" required className="input-field" value={newEvent.venue} onChange={e => setNewEvent({...newEvent, venue: e.target.value})} placeholder="e.g. Main Auditorium" />
            </div>
            <div className="md:col-span-2 mt-2 pt-6 border-t border-gray-100 flex justify-end">
              <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} type="submit" className="btn-primary shadow-brand-500/40 px-8">
                Launch Event
              </motion.button>
            </div>
          </form>
        </motion.div>
      )}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-panel rounded-3xl overflow-hidden shadow-lg border border-white/60 mb-10">
        <div className="px-8 py-6 border-b border-gray-100/60 bg-white/50 flex justify-between items-center">
          <div className="flex items-center">
            <div className="h-6 w-1 bg-brand-500 rounded-full mr-3"></div>
            <h2 className="text-xl font-bold text-slate-800">Active Events</h2>
          </div>
          <span className="bg-brand-100 text-brand-700 py-1 px-4 rounded-full text-sm font-bold shadow-sm">{events.length} Total</span>
        </div>
        <div className="overflow-x-auto p-4">
          <table className="min-w-full divide-y divide-gray-100">
            <thead>
              <tr className="bg-gray-50/50">
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider rounded-l-xl">Event Details</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-400 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-400 uppercase tracking-wider">Actions</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-400 uppercase tracking-wider rounded-r-xl">Scrub</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {events.map((event, idx) => (
                <tr key={event._id} className="hover:bg-brand-50/30 transition-colors">
                  <td className="px-6 py-5">
                    <div className="font-bold text-slate-900">{event.name}</div>
                    <div className="text-xs text-brand-600 font-semibold uppercase">{event.eventType}</div>
                  </td>
                  <td className="px-6 py-5">
                    <div className="text-sm font-medium text-gray-700">{format(new Date(event.dateTime), 'MMM d, yyyy')}</div>
                    <div className="text-xs text-gray-400">{event.venue}</div>
                  </td>
                  <td className="px-6 py-5 text-right">
                    <button onClick={() => handleDeleteEvent(event._id)} className="text-red-600 hover:text-red-800 text-xs font-bold px-4 py-2 bg-red-50 rounded-xl border border-red-100 transition-all hover:scale-105 shadow-sm">
                      Delete Event
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass-panel rounded-3xl overflow-hidden shadow-lg border border-white/60">
        <div className="px-8 py-6 border-b border-gray-100/60 bg-white/50 flex justify-between items-center">
          <div className="flex items-center">
            <div className="h-6 w-1 bg-brand-500 rounded-full mr-3"></div>
            <h2 className="text-xl font-bold text-slate-800">Master Registrations</h2>
          </div>
          <span className="bg-brand-100 text-brand-700 py-1 px-4 rounded-full text-sm font-bold shadow-sm">{registrations.length} Total</span>
        </div>
        
        <div className="overflow-x-auto p-4">
          <table className="min-w-full divide-y divide-gray-100">
            <thead>
              <tr>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider bg-gray-50/50 rounded-l-xl">Student Info</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider bg-gray-50/50">Event Details</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider bg-gray-50/50">Submission / Team</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider bg-gray-50/50">Status</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider bg-gray-50/50 rounded-r-xl">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {registrations.map((reg, index) => (
                <motion.tr 
                  initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.05 }}
                  key={reg._id} 
                  className="hover:bg-brand-50/40 transition-colors group"
                >
                  <td className="px-6 py-5">
                    <div className="font-bold text-slate-900">{reg.student?.name}</div>
                    <div className="text-sm font-medium text-gray-500">{reg.student?.email}</div>
                  </td>
                  <td className="px-6 py-5">
                    <div className="font-bold text-brand-600">{reg.event?.name}</div>
                    <div className="inline-block mt-1 bg-gray-100 text-gray-600 px-2 py-0.5 rounded text-xs font-semibold">{reg.event?.eventType}</div>
                  </td>
                  <td className="px-6 py-5 max-w-xs">
                    {reg.teamName && <div><span className="font-semibold text-gray-400 text-xs uppercase tracking-wider">Team</span><br/><span className="font-medium text-slate-800">{reg.teamName}</span></div>}
                    {reg.abstractUrl && <a href={`http://localhost:5000/${reg.abstractUrl}`} target="_blank" rel="noreferrer" className="inline-flex items-center text-sm font-semibold text-brand-600 hover:text-brand-800 bg-brand-50 px-3 py-1.5 rounded-lg hover:bg-brand-100 transition-colors"><FileText className="h-4 w-4 mr-1"/> View PDF</a>}
                    {!reg.teamName && !reg.abstractUrl && <span className="text-gray-400 italic text-sm font-medium">Individual Attendee</span>}
                  </td>
                  <td className="px-6 py-5">
                    <span className={`px-3 py-1.5 inline-flex text-xs font-bold uppercase tracking-wider rounded-lg shadow-sm
                      ${reg.status === 'Approved' ? 'bg-green-100 text-green-800 border border-green-200' : 
                        reg.status === 'Rejected' ? 'bg-red-100 text-red-800 border border-red-200' : 'bg-yellow-100 text-yellow-800 border border-yellow-200'}`}>
                      {reg.status}
                    </span>
                  </td>
                  <td className="px-6 py-5 whitespace-nowrap text-sm font-medium">
                    {reg.status === 'Pending' ? (
                      <div className="flex space-x-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                        <button onClick={() => updateStatus(reg._id, 'Approved')} className="text-green-600 bg-green-50 hover:bg-green-100 border border-green-200 p-2 rounded-xl shadow-sm transition-all" title="Approve">
                          <Check className="h-4 w-4" />
                        </button>
                        <button onClick={() => updateStatus(reg._id, 'Rejected')} className="text-red-600 bg-red-50 hover:bg-red-100 border border-red-200 p-2 rounded-xl shadow-sm transition-all" title="Reject">
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    ) : (
                      <span className="text-gray-300 italic text-xs px-2">Resolved</span>
                    )}
                  </td>
                  <td className="px-6 py-5 whitespace-nowrap text-right">
                    <button 
                      onClick={() => handleDeleteRegistration(reg._id)} 
                      className="text-gray-300 hover:text-red-600 hover:bg-red-50 p-2 rounded-xl transition-all"
                      title="Delete Record Permanently"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </td>
                </motion.tr>
              ))}
              {registrations.length === 0 && (
                <tr>
                  <td colSpan="5" className="px-6 py-12 text-center text-gray-500 font-medium text-lg">No registrations to review yet.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </motion.div>
    </PageWrapper>
  );
};
