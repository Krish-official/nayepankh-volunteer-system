import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { reportAPI } from '../../services/api';
import Card from '../common/Card';
import Loader from '../common/Loader';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  AreaChart,
  Area,
} from 'recharts';
import {
  TrendingUp,
  Users,
  Calendar,
  Award,
  Download,
  FileText,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { generatePDF } from '../../utils/pdfGenerator';

const COLORS = ['#0ea5e9', '#d946ef', '#22c55e', '#f59e0b', '#ef4444', '#8b5cf6'];

const Reports = () => {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState(null);
  const [volunteerGrowth, setVolunteerGrowth] = useState([]);
  const [eventCategories, setEventCategories] = useState([]);
  const [topVolunteers, setTopVolunteers] = useState([]);
  const [period, setPeriod] = useState('monthly');
  const [exportingPDF, setExportingPDF] = useState(false);

  const fetchAllReports = async () => {
    try {
      const [statsRes, growthRes, categoriesRes, topVolRes] = await Promise.all([
        reportAPI.getStats(),
        reportAPI.getVolunteerGrowth(),
        reportAPI.getEventCategories(),
        reportAPI.getTopVolunteers(),
      ]);

      setStats(statsRes.data.data);
      
      // Format growth data
      const formattedGrowth = growthRes.data.data.map(item => ({
        name: `${item._id.month}/${item._id.year}`,
        volunteers: item.count,
      }));
      setVolunteerGrowth(formattedGrowth);

      // Format categories data
      const formattedCategories = categoriesRes.data.data.map(item => ({
        name: item._id.charAt(0).toUpperCase() + item._id.slice(1),
        value: item.count,
      }));
      setEventCategories(formattedCategories);

      setTopVolunteers(topVolRes.data.data);
    } catch (error) {
      toast.error('Error fetching reports');
      console.error('Reports error:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllReports();
  }, [period]);

  const exportReportJSON = () => {
    const reportData = {
      stats,
      volunteerGrowth,
      eventCategories,
      topVolunteers,
      generatedAt: new Date().toISOString(),
    };

    const blob = new Blob([JSON.stringify(reportData, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `nayepankh-report-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success('JSON Report exported successfully!');
  };

  const exportReportPDF = () => {
    setExportingPDF(true);
    try {
      generatePDF(stats, volunteerGrowth, eventCategories, topVolunteers);
      toast.success('PDF Report generated successfully!');
    } catch (error) {
      toast.error('Error generating PDF report');
      console.error('PDF generation error:', error);
    } finally {
      setExportingPDF(false);
    }
  };

  if (loading) return <Loader />;

  const summaryCards = [
    {
      title: 'Total Volunteers',
      value: stats?.volunteers?.total || 0,
      icon: Users,
      color: 'from-blue-500 to-blue-600',
      change: '+12%',
    },
    {
      title: 'Active Volunteers',
      value: stats?.volunteers?.active || 0,
      icon: TrendingUp,
      color: 'from-green-500 to-green-600',
      change: '+8%',
    },
    {
      title: 'Total Events',
      value: stats?.events?.total || 0,
      icon: Calendar,
      color: 'from-purple-500 to-purple-600',
      change: '+5%',
    },
    {
      title: 'Total Hours',
      value: stats?.totalHours || 0,
      icon: Award,
      color: 'from-orange-500 to-orange-600',
      change: '+15%',
    },
  ];

  return (
    <div className="p-6 space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex justify-between items-center mb-6"
      >
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Reports & Analytics</h1>
          <p className="text-gray-600 mt-1">
            Comprehensive insights about your volunteer program
          </p>
        </div>
        <div className="flex space-x-3">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={exportReportPDF}
            disabled={exportingPDF}
            className="btn-primary flex items-center space-x-2"
          >
            <FileText size={20} />
            <span>{exportingPDF ? 'Generating...' : 'Export PDF'}</span>
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={exportReportJSON}
            className="btn-secondary flex items-center space-x-2"
          >
            <Download size={20} />
            <span>Export JSON</span>
          </motion.button>
        </div>
      </motion.div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {summaryCards.map((card, index) => {
          const Icon = card.icon;
          return (
            <Card key={index} delay={index * 0.1}>
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-gray-500 text-sm">{card.title}</p>
                  <h3 className="text-3xl font-bold mt-2">{card.value}</h3>
                  <span className="text-sm text-green-600 font-medium">
                    {card.change} this month
                  </span>
                </div>
                <div className={`p-3 rounded-lg bg-gradient-to-br ${card.color}`}>
                  <Icon className="text-white" size={24} />
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Volunteer Growth Chart */}
        <Card delay={0.2}>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-gray-800">Volunteer Growth</h2>
            <select
              value={period}
              onChange={(e) => setPeriod(e.target.value)}
              className="input w-32 text-sm"
            >
              <option value="monthly">Monthly</option>
              <option value="quarterly">Quarterly</option>
              <option value="yearly">Yearly</option>
            </select>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={volunteerGrowth}>
              <defs>
                <linearGradient id="colorVolunteers" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Area
                type="monotone"
                dataKey="volunteers"
                stroke="#0ea5e9"
                fillOpacity={1}
                fill="url(#colorVolunteers)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        {/* Event Categories Pie Chart */}
        <Card delay={0.3}>
          <h2 className="text-xl font-bold text-gray-800 mb-6">
            Event Categories Distribution
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={eventCategories}
                cx="50%"
                cy="50%"
                labelLine={true}
                label={({ name, percent }) =>
                  `${name} ${(percent * 100).toFixed(0)}%`
                }
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {eventCategories.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </Card>

        {/* Top Volunteers Bar Chart */}
        <Card delay={0.4}>
          <h2 className="text-xl font-bold text-gray-800 mb-6">
            Top 10 Volunteers by Hours
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart
              data={topVolunteers}
              layout="vertical"
              margin={{ left: 100 }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" />
              <YAxis
                type="category"
                dataKey="name"
                tick={{ fontSize: 12 }}
              />
              <Tooltip />
              <Bar dataKey="hoursContributed" fill="#0ea5e9" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Performance Metrics */}
        <Card delay={0.5}>
          <h2 className="text-xl font-bold text-gray-800 mb-6">
            Performance Metrics
          </h2>
          <div className="space-y-6">
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-gray-600">Volunteer Retention Rate</span>
                <span className="font-bold text-green-600">87%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2.5">
                <div
                  className="bg-gradient-to-r from-green-400 to-green-600 h-2.5 rounded-full"
                  style={{ width: '87%' }}
                ></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <span className="text-gray-600">Event Completion Rate</span>
                <span className="font-bold text-blue-600">92%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2.5">
                <div
                  className="bg-gradient-to-r from-blue-400 to-blue-600 h-2.5 rounded-full"
                  style={{ width: '92%' }}
                ></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <span className="text-gray-600">Average Volunteer Hours</span>
                <span className="font-bold text-purple-600">24 hrs</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2.5">
                <div
                  className="bg-gradient-to-r from-purple-400 to-purple-600 h-2.5 rounded-full"
                  style={{ width: '65%' }}
                ></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <span className="text-gray-600">Satisfaction Score</span>
                <span className="font-bold text-orange-600">4.5/5</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2.5">
                <div
                  className="bg-gradient-to-r from-orange-400 to-orange-600 h-2.5 rounded-full"
                  style={{ width: '90%' }}
                ></div>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Top Volunteers Table */}
      <Card delay={0.6}>
        <h2 className="text-xl font-bold text-gray-800 mb-6">
          Top Performing Volunteers
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50">
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Volunteer
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Email
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Hours
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Events
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {topVolunteers.map((volunteer, index) => (
                <motion.tr
                  key={volunteer._id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="hover:bg-gray-50 transition-colors"
                >
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center text-white font-bold text-sm mr-3">
                        {volunteer.name.charAt(0)}
                      </div>
                      <span className="font-medium text-gray-900">
                        {volunteer.name}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-500">
                    {volunteer.email}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="font-bold text-primary-600">
                      {volunteer.hoursContributed}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="font-bold text-secondary-600">
                      {volunteer.eventsAttended?.length || 0}
                    </span>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

export default Reports;