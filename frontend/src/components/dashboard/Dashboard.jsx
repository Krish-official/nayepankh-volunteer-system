import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { reportAPI } from '../../services/api';
import { Users, Calendar, Clock, TrendingUp } from 'lucide-react';
import Card from '../common/Card';
import Loader from '../common/Loader';

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchStats = async () => {
    try {
      const response = await reportAPI.getStats();
      setStats(response.data.data);
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  if (loading) return <Loader />;

  const statCards = [
    {
      title: 'Total Volunteers',
      value: stats?.volunteers?.total || 0,
      icon: Users,
      color: 'from-blue-500 to-blue-600',
      subtext: `${stats?.volunteers?.active || 0} Active`,
    },
    {
      title: 'Total Events',
      value: stats?.events?.total || 0,
      icon: Calendar,
      color: 'from-purple-500 to-purple-600',
      subtext: `${stats?.events?.upcoming || 0} Upcoming`,
    },
    {
      title: 'Total Hours',
      value: stats?.totalHours || 0,
      icon: Clock,
      color: 'from-green-500 to-green-600',
      subtext: 'Contributed',
    },
    {
      title: 'Pending Volunteers',
      value: stats?.volunteers?.pending || 0,
      icon: TrendingUp,
      color: 'from-orange-500 to-orange-600',
      subtext: 'Awaiting Approval',
    },
  ];

  return (
    <div className="p-6 space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
        <p className="text-gray-600 mt-1">Welcome to NayePankh Foundation</p>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} delay={index * 0.1}>
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-medium">{stat.title}</p>
                  <h3 className="text-3xl font-bold mt-2 text-gray-800">
                    {stat.value}
                  </h3>
                  <p className="text-sm text-gray-500 mt-1">{stat.subtext}</p>
                </div>
                <div className={`p-3 rounded-lg bg-gradient-to-br ${stat.color}`}>
                  <Icon className="text-white" size={24} />
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Recent Activities */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Volunteers */}
        <Card delay={0.4}>
          <h2 className="text-xl font-bold mb-4 text-gray-800">Recent Volunteers</h2>
          <div className="space-y-3">
            {stats?.recentVolunteers?.length > 0 ? (
              stats.recentVolunteers.map((volunteer, index) => (
                <motion.div
                  key={volunteer._id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center text-white font-semibold">
                      {volunteer.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-medium text-gray-800">{volunteer.name}</p>
                      <p className="text-sm text-gray-500">{volunteer.email}</p>
                    </div>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    volunteer.status === 'active' 
                      ? 'bg-green-100 text-green-800'
                      : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {volunteer.status}
                  </span>
                </motion.div>
              ))
            ) : (
              <p className="text-gray-500 text-center py-4">No recent volunteers</p>
            )}
          </div>
        </Card>

        {/* Recent Events */}
        <Card delay={0.5}>
          <h2 className="text-xl font-bold mb-4 text-gray-800">Recent Events</h2>
          <div className="space-y-3">
            {stats?.recentEvents?.length > 0 ? (
              stats.recentEvents.map((event, index) => (
                <motion.div
                  key={event._id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-medium text-gray-800">{event.title}</p>
                      <p className="text-sm text-gray-500 mt-1">
                        {new Date(event.date).toLocaleDateString()}
                      </p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      event.status === 'upcoming'
                        ? 'bg-blue-100 text-blue-800'
                        : event.status === 'completed'
                        ? 'bg-green-100 text-green-800'
                        : 'bg-purple-100 text-purple-800'
                    }`}>
                      {event.status}
                    </span>
                  </div>
                </motion.div>
              ))
            ) : (
              <p className="text-gray-500 text-center py-4">No recent events</p>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;