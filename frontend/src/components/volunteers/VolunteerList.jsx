import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { volunteerAPI } from '../../services/api';
import { Search, Plus, Mail, Phone, Eye, Edit, Trash2 } from 'lucide-react';
import Card from '../common/Card';
import Loader from '../common/Loader';
import toast from 'react-hot-toast';

const VolunteerList = () => {
  const [volunteers, setVolunteers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  const fetchVolunteers = async () => {
    try {
      const params = {};
      if (searchTerm) params.search = searchTerm;
      if (statusFilter) params.status = statusFilter;
      
      const response = await volunteerAPI.getAll(params);
      setVolunteers(response.data.data);
    } catch (error) {
      toast.error('Error fetching volunteers');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVolunteers();
  }, [searchTerm, statusFilter]);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this volunteer?')) {
      try {
        await volunteerAPI.delete(id);
        toast.success('Volunteer deleted successfully');
        fetchVolunteers();
      } catch (error) {
        toast.error('Error deleting volunteer');
      }
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="p-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">Volunteers</h1>
            <p className="text-gray-600 mt-1">Manage your volunteer database</p>
          </div>
          <Link to="/volunteers/add">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-primary flex items-center space-x-2"
            >
              <Plus size={20} />
              <span>Add Volunteer</span>
            </motion.button>
          </Link>
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search volunteers..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input pl-10 w-full"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="input md:w-48"
          >
            <option value="">All Status</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
            <option value="pending">Pending</option>
          </select>
        </div>
      </motion.div>

      {/* Volunteers Grid */}
      {volunteers.length === 0 ? (
        <Card>
          <p className="text-center text-gray-500 py-8">No volunteers found</p>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {volunteers.map((volunteer, index) => (
            <Card key={volunteer._id} delay={index * 0.05}>
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center text-white font-bold text-lg">
                    {volunteer.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800">{volunteer.name}</h3>
                    <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${
                      volunteer.status === 'active'
                        ? 'bg-green-100 text-green-800'
                        : volunteer.status === 'pending'
                        ? 'bg-yellow-100 text-yellow-800'
                        : 'bg-gray-100 text-gray-800'
                    }`}>
                      {volunteer.status}
                    </span>
                  </div>
                </div>
              </div>

              <div className="space-y-2 mb-4">
                <div className="flex items-center text-sm text-gray-600">
                  <Mail size={16} className="mr-2" />
                  {volunteer.email}
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <Phone size={16} className="mr-2" />
                  {volunteer.phone}
                </div>
              </div>

              <div className="mb-4">
                <p className="text-sm text-gray-600">
                  <span className="font-semibold">Hours:</span> {volunteer.hoursContributed || 0}
                </p>
                <p className="text-sm text-gray-600">
                  <span className="font-semibold">Events:</span> {volunteer.eventsAttended?.length || 0}
                </p>
              </div>

              <div className="flex items-center space-x-2">
                <Link to={`/volunteers/${volunteer._id}`} className="flex-1">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full btn-secondary flex items-center justify-center space-x-2 text-sm"
                  >
                    <Eye size={16} />
                    <span>View</span>
                  </motion.button>
                </Link>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleDelete(volunteer._id)}
                  className="p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition-colors"
                >
                  <Trash2 size={16} />
                </motion.button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default VolunteerList;