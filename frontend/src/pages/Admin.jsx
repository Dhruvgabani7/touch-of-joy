import { useState, useEffect } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';
import { Users, Calendar, MessageSquare, LogOut, Loader2, Trash2 } from 'lucide-react';

const Admin = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [token, setToken] = useState(localStorage.getItem('adminToken') || '');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const [activeTab, setActiveTab] = useState('appointments');
  const [appointments, setAppointments] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [isFetching, setIsFetching] = useState(false);

  const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

  useEffect(() => {
    if (token) {
      setIsAuthenticated(true);
      fetchData();
    }
  }, [token, activeTab]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      // Create default admin if it doesn't exist just for testing
      try {
        await axios.post(`${apiUrl}/admin/setup`);
      } catch (e) {
        // Ignore if already exists
      }

      const res = await axios.post(`${apiUrl}/admin/login`, { username, password });
      if (res.data.success) {
        setToken(res.data.token);
        localStorage.setItem('adminToken', res.data.token);
        setIsAuthenticated(true);
        toast.success('Login successful');
      }
    } catch (error) {
      toast.error('Invalid credentials');
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = () => {
    setToken('');
    localStorage.removeItem('adminToken');
    setIsAuthenticated(false);
  };

  const fetchData = async () => {
    setIsFetching(true);
    try {
      const config = { headers: { Authorization: `Bearer ${token}` } };
      if (activeTab === 'appointments') {
        const res = await axios.get(`${apiUrl}/appointments`, config);
        setAppointments(res.data.data);
      } else {
        const res = await axios.get(`${apiUrl}/contact`, config);
        setContacts(res.data.data);
      }
    } catch (error) {
      if (error.response?.status === 401) {
        handleLogout();
        toast.error('Session expired. Please log in again.');
      }
    } finally {
      setIsFetching(false);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center bg-gray-50 dark:bg-[#111] px-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass-card p-8 md:p-10 w-full max-w-md"
        >
          <div className="text-center mb-8">
            <h2 className="text-3xl font-heading font-semibold">Admin Portal</h2>
            <p className="text-text-light dark:text-gray-400 mt-2">Sign in to manage Touch Of Joy</p>
            <p className="text-xs text-primary mt-4 bg-primary/10 py-2 rounded-md">Demo credentials: admin / password123</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2">Username</label>
              <input 
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary outline-none"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Password</label>
              <input 
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary outline-none"
                required
              />
            </div>
            <button 
              type="submit" 
              disabled={isLoading}
              className="btn-primary w-full flex justify-center items-center h-12"
            >
              {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Sign In'}
            </button>
          </form>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#111] pb-20">
      {/* Admin Header */}
      <div className="bg-white dark:bg-[#1a1a1a] border-b border-gray-200 dark:border-gray-800 sticky top-20 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row justify-between items-center gap-4">
          <h1 className="text-2xl font-heading font-semibold flex items-center gap-2">
            <Users className="text-primary w-6 h-6" />
            Dashboard
          </h1>
          <div className="flex items-center gap-4">
            <div className="flex bg-gray-100 dark:bg-gray-800 p-1 rounded-lg">
              <button 
                onClick={() => setActiveTab('appointments')}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors flex items-center gap-2 ${activeTab === 'appointments' ? 'bg-white dark:bg-gray-700 shadow-sm text-primary' : 'text-gray-500 hover:text-gray-900 dark:hover:text-white'}`}
              >
                <Calendar className="w-4 h-4" /> Appointments
              </button>
              <button 
                onClick={() => setActiveTab('contacts')}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors flex items-center gap-2 ${activeTab === 'contacts' ? 'bg-white dark:bg-gray-700 shadow-sm text-primary' : 'text-gray-500 hover:text-gray-900 dark:hover:text-white'}`}
              >
                <MessageSquare className="w-4 h-4" /> Messages
              </button>
            </div>
            <button 
              onClick={handleLogout}
              className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-lg transition-colors"
              title="Logout"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="glass-card p-6 flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-full flex items-center justify-center">
              <Calendar className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-gray-500 font-medium">Total Appointments</p>
              <p className="text-2xl font-bold">{appointments.length}</p>
            </div>
          </div>
          <div className="glass-card p-6 flex items-center gap-4">
            <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-full flex items-center justify-center">
              <MessageSquare className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-gray-500 font-medium">Total Messages</p>
              <p className="text-2xl font-bold">{contacts.length}</p>
            </div>
          </div>
        </div>

        {/* Content Table */}
        <div className="glass-card rounded-xl overflow-hidden">
          {isFetching ? (
            <div className="p-12 flex justify-center">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
          ) : activeTab === 'appointments' ? (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50 dark:bg-gray-800/50 border-b border-gray-200 dark:border-gray-700">
                    <th className="px-6 py-4 text-sm font-semibold">Client</th>
                    <th className="px-6 py-4 text-sm font-semibold">Contact</th>
                    <th className="px-6 py-4 text-sm font-semibold">Service</th>
                    <th className="px-6 py-4 text-sm font-semibold">Date & Time</th>
                    <th className="px-6 py-4 text-sm font-semibold">Booked On</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                  {appointments.length === 0 ? (
                    <tr><td colSpan="5" className="px-6 py-8 text-center text-gray-500">No appointments found</td></tr>
                  ) : (
                    appointments.map((apt) => (
                      <tr key={apt._id} className="hover:bg-gray-50/50 dark:hover:bg-gray-800/20 transition-colors">
                        <td className="px-6 py-4 whitespace-nowrap font-medium">{apt.name}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          <div>{apt.email}</div>
                          <div>{apt.phone}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full">{apt.service}</span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                          {new Date(apt.date).toLocaleDateString()} at {apt.time}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {new Date(apt.createdAt).toLocaleDateString()}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50 dark:bg-gray-800/50 border-b border-gray-200 dark:border-gray-700">
                    <th className="px-6 py-4 text-sm font-semibold">Name</th>
                    <th className="px-6 py-4 text-sm font-semibold">Email</th>
                    <th className="px-6 py-4 text-sm font-semibold">Message</th>
                    <th className="px-6 py-4 text-sm font-semibold">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                  {contacts.length === 0 ? (
                    <tr><td colSpan="4" className="px-6 py-8 text-center text-gray-500">No messages found</td></tr>
                  ) : (
                    contacts.map((msg) => (
                      <tr key={msg._id} className="hover:bg-gray-50/50 dark:hover:bg-gray-800/20 transition-colors">
                        <td className="px-6 py-4 whitespace-nowrap font-medium">{msg.name}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{msg.email}</td>
                        <td className="px-6 py-4 text-sm max-w-xs truncate">{msg.message}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {new Date(msg.createdAt).toLocaleDateString()}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Admin;
