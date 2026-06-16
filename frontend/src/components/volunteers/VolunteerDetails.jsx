import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { volunteerAPI } from '../../services/api';
import { ArrowLeft, Mail, Phone, MapPin, Calendar, Clock, Edit } from 'lucide-react';
import Card from '../common/Card';
import Loader from '../common/Loader';
import toast from 'react-hot-toast';

const VolunteerDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [volunteer, setVolunteer] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchVolunteer();
  }, [id]);

  const fetchVolunteer = async () => {
    try {
      const response = await volunteerAPI.getOne(id);
      setVolunteer(response.data.data);
    } catch (error) {
      toast.error('Error fetching volunteer details');
      navigate('/volunteers');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loader />;
  if (!volunteer) return null;

  return (
    <div className="p-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <button
          onClick={() => navigate('/volunteers')}
          className="flex items-center text-gray-600 hover:text-gray-800 mb-4"
        >
          <ArrowLeft size={20} className="mr-2" />
          Back to Volunteers
        </button>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Info */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <div className="flex items-start justify-between mb-6">
              <div className="flex items-center space-x-4">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center text-white font-bold text-3xl">
                  {volunteer.name.charAt(0)}
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-gray-800">{volunteer.name}</h1>
                  <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium mt-2 ${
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

            <div className="space-y-4">
              <div className="flex items-center text-gray-700">
                <Mail className="mr-3 text-primary-500" size={20} />
                <span>{volunteer.email}</span>
              </div>
              <div className="flex items-center text-gray-700">
                <Phone className="mr-3 text-primary-500" size={20} />
                <span>{volunteer.phone}</span>
              </div>
              {volunteer.address && (
                <div className="flex items-start text-gray-700">
                  <MapPin className="mr-3 text-primary-500 mt-1" size={20} />
                  <span>
                    {volunteer.address.street && `${volunteer.address.street}, `}
                    {volunteer.address.city && `${volunteer.address.city}, `}
                    {volunteer.address.state && `${volunteer.address.state} `}
                    {volunteer.address.pincode}
                  </span>
                </div>
              )}
              <div className="flex items-center text-gray-700">
                <Calendar className="mr-3 text-primary-500" size={20} />
                <span>Joined: {new Date(volunteer.joinedDate).toLocaleDateString()}</span>
              </div>
            </div>

            {volunteer.skills && volunteer.skills.length > 0 && (
              <div className="mt-6">
                <h3 className="font-semibold text-gray-800 mb-3">Skills</h3>
                <div className="flex flex-wrap gap-2">
                  {volunteer.skills.map((skill, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {volunteer.notes && (
              <div className="mt-6">
                <h3 className="font-semibold text-gray-800 mb-2">Notes</h3>
                <p className="text-gray-600">{volunteer.notes}</p>
              </div>
            )}
          </Card>
        </div>

        {/* Stats Sidebar */}
        <div className="space-y-6">
          <Card>
            <h3 className="font-semibold text-gray-800 mb-4">Statistics</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Hours Contributed</span>
                <span className="text-2xl font-bold text-primary-600">
                  {volunteer.hoursContributed || 0}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Events Attended</span>
                <span className="text-2xl font-bold text-secondary-600">
                  {volunteer.eventsAttended?.length || 0}
                </span>
              </div>
              <div className="pt-4 border-t">
                <span className="text-gray-600 block mb-2">Availability</span>
                <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                  {volunteer.availability}
                </span>
              </div>
            </div>
          </Card>

          {volunteer.eventsAttended && volunteer.eventsAttended.length > 0 && (
            <Card>
              <h3 className="font-semibold text-gray-800 mb-4">Recent Events</h3>
              <div className="space-y-3">
                {volunteer.eventsAttended.slice(0, 5).map((event) => (
                  <div key={event._id} className="p-3 bg-gray-50 rounded-lg">
                    <p className="font-medium text-gray-800 text-sm">{event.title}</p>
                    <p className="text-xs text-gray-500 mt-1">
                      {new Date(event.date).toLocaleDateString()}
                    </p>
                  </div>
                ))}
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default VolunteerDetails;