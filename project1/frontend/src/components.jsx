import React, { useContext, useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { AuthContext } from './context';
import { Calendar, User, LogOut, CheckCircle, XCircle, Bot, MessageSquare, Send } from 'lucide-react';
import { format } from 'date-fns';
import { motion, AnimatePresence } from 'framer-motion';
import api from './api';

export const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const NavLink = ({ to, children }) => {
    const isActive = location.pathname === to;
    return (
      <Link to={to} className={`relative px-3 py-2 text-sm font-medium transition-colors ${isActive ? 'text-brand-600' : 'text-gray-600 hover:text-brand-500'}`}>
        {children}
        {isActive && (
          <motion.div layoutId="navbar-indicator" className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-500 rounded-full" />
        )}
      </Link>
    );
  };

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 100, damping: 20 }}
      className="glass-panel sticky top-0 z-50 border-b-0 border-white/40"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center group">
              <motion.div whileHover={{ rotate: 10, scale: 1.1 }} transition={{ type: "spring", stiffness: 400, damping: 10 }}>
                <img src="/logo.png" alt="PulsePoint Logo" className="h-10 w-auto drop-shadow-md" />
              </motion.div>
              <span className="ml-2 text-2xl font-black bg-clip-text text-transparent bg-gradient-to-r from-brand-600 to-accent-500 tracking-tight">
                PulsePoint
              </span>
            </Link>
            <div className="hidden sm:ml-8 sm:flex sm:space-x-4">
              <NavLink to="/">Home</NavLink>
              <NavLink to="/events">Events</NavLink>
            </div>
          </div>
          <div className="flex items-center">
            {user ? (
              <div className="hidden sm:ml-6 sm:flex sm:items-center space-x-4">
                <Link to={user.role === 'admin' ? '/admin' : '/dashboard'} className="text-gray-600 hover:text-brand-600 flex items-center px-3 py-2 rounded-lg hover:bg-brand-50 transition-colors">
                  <User className="h-4 w-4 mr-2" />
                  <span className="text-sm font-medium">Dashboard</span>
                </Link>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleLogout}
                  className="flex items-center text-sm font-medium text-red-600 hover:text-white hover:bg-red-500 border border-red-200 px-4 py-2 rounded-xl transition-all shadow-sm"
                >
                  <LogOut className="h-4 w-4 mr-1" /> Logout
                </motion.button>
              </div>
            ) : (
              <div className="flex space-x-3 items-center">
                <Link to="/login" className="text-gray-600 hover:text-brand-600 px-4 py-2 rounded-xl text-sm font-medium transition-colors hover:bg-gray-50">Login</Link>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Link to="/signup" className="btn-primary text-sm tracking-wide">Sign Up</Link>
                </motion.div>
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.nav>
  );
};

export const Footer = () => (
  <footer className="glass-panel mt-auto rounded-none border-t border-white/40">
    <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8 flex items-center justify-between">
      <div className="flex items-center space-x-2">
        <img src="/logo.png" alt="PulsePoint Logo" className="h-6 w-auto opacity-50 grayscale" />
        <span className="text-lg font-bold text-gray-400 tracking-tight">PulsePoint</span>
      </div>
      <p className="text-sm text-gray-500">&copy; {new Date().getFullYear()} All rights reserved.</p>
    </div>
  </footer>
);

export const EventCard = ({ event, onRegisterClick, delay = 0 }) => {
  const isUpcoming = new Date(event.dateTime) > new Date();
  const [imgError, setImgError] = useState(false);

  // Map event title to a relevant high-quality background image
  const getImageUrl = (event, useFallback = false) => {
    const t = (event.name + " " + (event.eventType || '')).toLowerCase();
    
    // Custom Uploaded Images Integration
    if (!useFallback) {
      if (t.includes('paper') || t.includes('presentation')) return '/paper.jpg';
      if (t.includes('hack') || t.includes('code') || t.includes('software')) return '/hackathon.jpg';
    }

    // Unsplash Fallbacks
    if (t.includes('paper') || t.includes('presentation')) return 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=600';
    if (t.includes('hack') || t.includes('code') || t.includes('tech') || t.includes('software')) return 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=600';
    if (t.includes('science') || t.includes('data') || t.includes('ai') || t.includes('machine')) return 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&q=80&w=600';
    if (t.includes('art') || t.includes('design') || t.includes('creative')) return 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&q=80&w=600';
    if (t.includes('business') || t.includes('startup') || t.includes('pitch')) return 'https://images.unsplash.com/photo-1556761175-5973dc0f32b7?auto=format&fit=crop&q=80&w=600';
    if (t.includes('music') || t.includes('dance') || t.includes('culture')) return 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&q=80&w=600';
    
    const fallbacks = [
      'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1540317580384-e54afdd3dd8c?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1523580494112-071d16940361?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&q=80&w=600'
    ];
    return fallbacks[event.name.length % fallbacks.length];
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: delay * 0.1, ease: 'easeOut' }}
      whileHover={{ y: -8, transition: { duration: 0.2 } }}
      className="flex flex-col h-full bg-white/80 backdrop-blur-xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_50px_rgba(14,165,233,0.1)] rounded-[2rem] border border-white/60 overflow-hidden transition-all duration-300 group"
    >
      <div className="h-56 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent z-10 transition-opacity group-hover:opacity-40"></div>
        <img 
          src={getImageUrl(event, imgError)} 
          onError={() => setImgError(true)} 
          alt={event.name} 
          className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 ease-out" 
        />
        <div className="absolute top-5 right-5 z-20">
          <span className="px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest bg-white/90 backdrop-blur-md text-brand-700 shadow-xl border border-white/50">
            {event.eventType}
          </span>
        </div>
      </div>
      
      <div className="p-8 flex flex-col flex-grow relative bg-white/40">
        <h3 className="text-2xl font-black text-slate-900 mb-3 tracking-tight group-hover:text-brand-600 transition-colors duration-300 line-clamp-1">{event.name}</h3>
        <p className="text-slate-500 text-sm mb-8 line-clamp-2 font-medium leading-relaxed">{event.description}</p>
        
        <div className="mt-auto grid grid-cols-1 gap-3 mb-8">
          <div className="flex items-center gap-3 bg-slate-50/80 p-3 rounded-2xl border border-slate-100/50">
            <div className="p-2 bg-brand-100/50 rounded-xl text-brand-600">
              <Calendar className="h-4 w-4" />
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Date & Time</p>
              <p className="text-sm font-bold text-slate-700">{format(new Date(event.dateTime), 'MMM d, h:mm a')}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3 bg-slate-50/80 p-3 rounded-2xl border border-slate-100/50">
            <div className="p-2 bg-accent-100/50 rounded-xl text-accent-600">
              <User className="h-4 w-4" />
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Venue Location</p>
              <p className="text-sm font-bold text-slate-700 truncate max-w-[180px]">{event.venue}</p>
            </div>
          </div>
        </div>

        <motion.button 
          whileHover={isUpcoming ? { scale: 1.02, y: -2 } : {}}
          whileTap={isUpcoming ? { scale: 0.98 } : {}}
          onClick={() => onRegisterClick(event)}
          disabled={!isUpcoming}
          className={`w-full py-4 px-6 rounded-2xl font-extrabold text-sm uppercase tracking-widest transition-all duration-300 shadow-lg
            ${isUpcoming ? 'bg-gradient-to-r from-brand-600 to-brand-500 text-white shadow-brand-500/30' 
            : 'bg-slate-100 text-slate-400 cursor-not-allowed border border-slate-200 shadow-none'}`}
        >
          {isUpcoming ? 'Reserve Slot' : 'Closed'}
        </motion.button>
      </div>
    </motion.div>
  );
};

export const RegistrationModal = ({ event, isOpen, onClose }) => {
  const [teamName, setTeamName] = useState('');
  const [teamMembers, setTeamMembers] = useState('');
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: '', msg: '' });

  // Reset state when opened
  useEffect(() => {
    if (isOpen) {
      setTeamName(''); setTeamMembers(''); setFile(null); setStatus({ type: '', msg: '' });
    }
  }, [isOpen]);

  const isHackathon = event?.eventType === 'Hackathon';
  const isPaperPresentation = event?.eventType === 'Paper Presentation';

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      setStatus({ type: '', msg: '' });
      
      const formData = new FormData();
      formData.append('event', event._id);
      
      if (isHackathon) {
        formData.append('teamName', teamName);
        const membersArr = teamMembers.split(',').map(m => m.trim());
        formData.append('teamMembers', JSON.stringify(membersArr));
      }
      
      if (isPaperPresentation && file) {
        formData.append('abstractFile', file);
      }

      const res = await api.post('/registrations', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      if (res.data.success) {
        setStatus({ type: 'success', msg: 'Registration successful!' });
        setTimeout(() => onClose(), 2000);
      }
    } catch (err) {
      setStatus({ 
        type: 'error', 
        msg: err.response?.data?.message || 'Registration failed' 
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
          />
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }} 
            animate={{ opacity: 1, scale: 1, y: 0 }} 
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="bg-white/95 backdrop-blur-xl border border-white/50 rounded-3xl shadow-2xl shadow-brand-900/20 max-w-md w-full overflow-hidden relative z-10"
          >
            <div className="px-6 py-5 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
              <div>
                <h3 className="text-xl font-bold text-gray-900 tracking-tight">Register</h3>
                <p className="text-sm text-brand-600 font-medium">{event?.name}</p>
              </div>
              <button onClick={onClose} className="text-gray-400 hover:text-gray-800 transition-colors bg-white rounded-full p-2 shadow-sm border border-gray-100">
                <XCircle className="h-6 w-6" />
              </button>
            </div>
            
            <div className="p-6">
              <AnimatePresence>
                {status.msg && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0, mb: 0 }}
                    animate={{ opacity: 1, height: 'auto', mb: 16 }}
                    exit={{ opacity: 0, height: 0, mb: 0 }}
                    className={`p-4 rounded-xl flex items-center text-sm font-medium border ${status.type === 'success' ? 'bg-green-50 text-green-700 border-green-200' : 'bg-red-50 text-red-700 border-red-200'}`}
                  >
                    {status.type === 'success' ? <CheckCircle className="h-5 w-5 mr-3 flex-shrink-0" /> : <XCircle className="h-5 w-5 mr-3 flex-shrink-0" />}
                    <span>{status.msg}</span>
                  </motion.div>
                )}
              </AnimatePresence>
              
              <form onSubmit={handleSubmit} className="space-y-5">
                {isHackathon && (
                  <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}>
                    <label className="block text-sm font-semibold text-gray-700 ml-1 mb-1">Team Name</label>
                    <input type="text" className="input-field" required value={teamName} onChange={e => setTeamName(e.target.value)} placeholder="e.g. Code Ninjas" />
                  </motion.div>
                )}
                
                {isHackathon && (
                  <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
                    <label className="block text-sm font-semibold text-gray-700 ml-1 mb-1">Team Members <span className="text-gray-400 font-normal">(comma separated emails)</span></label>
                    <textarea className="input-field resize-none" rows="2" required value={teamMembers} onChange={e => setTeamMembers(e.target.value)} placeholder="member1@test.com, member2@test.com"></textarea>
                  </motion.div>
                )}

                {isPaperPresentation && (
                  <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}>
                    <label className="block text-sm font-semibold text-gray-700 ml-1 mb-1">Upload Abstract (PDF/DOC)</label>
                    <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-xl hover:bg-brand-50/50 transition-colors">
                      <div className="space-y-1 text-center">
                        <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true"><path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                        <div className="flex text-sm text-gray-600 justify-center">
                          <label className="relative cursor-pointer bg-white rounded-md font-medium text-brand-600 hover:text-brand-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-brand-500">
                            <span>Upload a file</span>
                            <input type="file" required accept=".pdf,.doc,.docx" className="sr-only" onChange={e => setFile(e.target.files[0])} />
                          </label>
                        </div>
                        <p className="text-xs text-gray-500">{file ? file.name : 'PDF, DOC up to 5MB'}</p>
                      </div>
                    </div>
                  </motion.div>
                )}

                {(!isHackathon && !isPaperPresentation) && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-brand-50 p-4 rounded-xl border border-brand-100 flex items-start">
                    <div className="flex-shrink-0 mt-0.5">
                      <User className="h-5 w-5 text-brand-600" />
                    </div>
                    <p className="text-sm text-brand-800 ml-3">You are registering as an individual attendee for this event. No additional information is required.</p>
                  </motion.div>
                )}

                <motion.button 
                  whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                  type="submit" disabled={loading} 
                  className="btn-primary w-full mt-6 py-3 flex justify-center items-center text-lg shadow-brand-500/40"
                >
                  {loading ? (
                    <span className="flex items-center">
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                      Processing...
                    </span>
                  ) : 'Confirm Registration'}
                </motion.button>
              </form>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export const AIBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([
    { role: 'bot', text: "Hi! I'm your PulsePoint assistant. How can I help you register today?" }
  ]);
  const [loading, setLoading] = useState(false);
  const scrollRef = React.useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!message.trim()) return;

    const userMsg = { role: 'user', text: message };
    setMessages(prev => [...prev, userMsg]);
    setMessage('');
    setLoading(true);

    try {
      const res = await api.post('/ai/chat', { message: userMsg.text });
      setMessages(prev => [...prev, { role: 'bot', text: res.data.response }]);
    } catch (err) {
      setMessages(prev => [...prev, { role: 'bot', text: "Sorry, I'm having trouble connecting to my brain right now. Please try again later." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="mb-4 w-80 sm:w-96 glass-panel overflow-hidden flex flex-col shadow-2xl border-white/40 h-[500px]"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-brand-600 to-brand-500 p-4 text-white flex justify-between items-center">
              <div className="flex items-center space-x-2">
                <div className="bg-white/20 p-1.5 rounded-lg backdrop-blur-md">
                  <Bot className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm tracking-tight">Registration Assistant</h4>
                  <div className="flex items-center space-x-1.5">
                    <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
                    <span className="text-[10px] uppercase tracking-widest font-semibold text-white/80">Online</span>
                  </div>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="hover:bg-white/20 p-2 rounded-xl transition-colors"
                aria-label="Close Chat"
              >
                <XCircle className="h-5 w-5" />
              </button>
            </div>

            {/* Messages */}
            <div 
              ref={scrollRef}
              className="flex-grow overflow-y-auto p-4 space-y-4 bg-slate-50/30 scroll-smooth"
            >
              {messages.map((msg, i) => (
                <motion.div
                  initial={{ opacity: 0, x: msg.role === 'user' ? 20 : -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  key={i}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                <div className={`max-w-[85%] px-4 py-2.5 rounded-2xl text-sm shadow-sm ring-1 ring-black/5 whitespace-pre-wrap ${
                  msg.role === 'user' 
                    ? 'bg-brand-600 text-white rounded-tr-none' 
                    : 'bg-white text-gray-800 rounded-tl-none border border-gray-100'
                }`}>
                    {msg.text}
                  </div>
                </motion.div>
              ))}
              {loading && (
                <div className="flex justify-start">
                  <div className="bg-white text-gray-800 px-4 py-3 rounded-2xl rounded-tl-none shadow-sm ring-1 ring-black/5 border border-gray-100 flex space-x-1">
                    <span className="w-1.5 h-1.5 bg-gray-300 rounded-full animate-bounce" />
                    <span className="w-1.5 h-1.5 bg-gray-300 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                    <span className="w-1.5 h-1.5 bg-gray-300 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
                  </div>
                </div>
              )}
            </div>

            {/* Input */}
            <form onSubmit={handleSend} className="p-4 bg-white/50 backdrop-blur-md border-t border-gray-100 flex space-x-2">
              <input
                type="text"
                value={message}
                onChange={e => setMessage(e.target.value)}
                placeholder="Ask about events or register..."
                className="flex-grow bg-white/80 border border-gray-200 rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/20 transition-all placeholder:text-gray-400"
              />
              <button 
                type="submit"
                disabled={!message.trim() || loading}
                className="bg-brand-600 text-white p-2 rounded-xl hover:bg-brand-700 disabled:opacity-50 disabled:grayscale transition-all shadow-lg shadow-brand-500/20 active:scale-95 text-xs flex items-center justify-center h-10 w-10"
              >
                <Send className="h-5 w-5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toggle Button */}
      <motion.button
        whileHover={{ scale: 1.05, rotate: 5 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="bg-brand-600 text-white p-4 rounded-2xl shadow-xl shadow-brand-500/40 flex items-center justify-center border-t border-white/40 ring-1 ring-white/20 active:shadow-brand-500/20 transition-all group overflow-hidden relative"
      >
        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent group-hover:translate-x-full transition-transform duration-1000"></div>
        {isOpen ? <XCircle className="h-7 w-7" /> : <MessageSquare className="h-7 w-7" />}
        {!isOpen && (
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-accent-500 rounded-full border-2 border-white animate-bounce" />
        )}
      </motion.button>
    </div>
  );
};
