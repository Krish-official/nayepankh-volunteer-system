import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  LayoutDashboard,
  Users,
  Calendar,
  BarChart3,
  UserPlus,
  CalendarPlus,
  Sparkles,
} from 'lucide-react';

const menuItems = [
  { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard, gradient: 'from-blue-500 to-blue-600' },
  { name: 'Volunteers', path: '/volunteers', icon: Users, gradient: 'from-purple-500 to-purple-600' },
  { name: 'Add Volunteer', path: '/volunteers/add', icon: UserPlus, gradient: 'from-green-500 to-green-600' },
  { name: 'Events', path: '/events', icon: Calendar, gradient: 'from-orange-500 to-orange-600' },
  { name: 'Add Event', path: '/events/add', icon: CalendarPlus, gradient: 'from-pink-500 to-pink-600' },
  { name: 'Reports', path: '/reports', icon: BarChart3, gradient: 'from-indigo-500 to-indigo-600' },
];

const Sidebar = () => {
  const location = useLocation();

  return (
    <motion.div
      initial={{ x: -300 }}
      animate={{ x: 0 }}
      className="w-72 glass-effect shadow-2xl min-h-screen p-6 border-r border-white/20"
    >
      <div className="mb-8">
        <div className="flex items-center space-x-2 mb-2">
          <Sparkles className="text-primary-500" size={20} />
          <h2 className="text-lg font-bold gradient-text">Navigation</h2>
        </div>
        <div className="h-1 w-16 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full"></div>
      </div>

      <nav className="space-y-2">
        {menuItems.map((item, index) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;

          return (
            <Link key={item.path} to={item.path}>
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ x: 8, scale: 1.02 }}
                className={`flex items-center space-x-3 px-4 py-3.5 rounded-xl transition-all duration-300 ${
                  isActive
                    ? `bg-gradient-to-r ${item.gradient} text-white shadow-lg shadow-${item.gradient.split('-')[1]}-500/50`
                    : 'text-gray-700 hover:bg-white/50'
                }`}
              >
                <div className={`p-2 rounded-lg ${isActive ? 'bg-white/20' : 'bg-gray-100'}`}>
                  <Icon size={20} className={isActive ? 'text-white' : 'text-gray-600'} />
                </div>
                <span className="font-semibold">{item.name}</span>
                {isActive && (
                  <motion.div
                    layoutId="activeIndicator"
                    className="ml-auto w-2 h-2 bg-white rounded-full"
                  />
                )}
              </motion.div>
            </Link>
          );
        })}
      </nav>

      <div className="mt-8 p-4 bg-gradient-to-br from-primary-50 to-purple-50 rounded-xl border border-primary-100">
        <h3 className="font-bold text-gray-800 mb-2">Need Help?</h3>
        <p className="text-sm text-gray-600 mb-3">
          Check our documentation or contact support.
        </p>
        <button className="w-full px-4 py-2 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-lg text-sm font-medium hover:shadow-lg transition-all">
          Get Support
        </button>
      </div>
    </motion.div>
  );
};

export default Sidebar;