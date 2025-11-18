import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getFilteredNavigation, NavItem } from '../utils/navigationConfig';
import { 
  ChevronDown,
  ChevronRight,
  Home,
  Grid,
  BookOpen,
  Calendar,
  User,
  FileText,
  Table,
  PieChart,
  Box,
  LogOut,
  Languages,
  UserPlus,
  Building2,
  MapPinHouse,
  Earth,
  Ear,
  FileSpreadsheet,
  Film
} from 'lucide-react';
import Logo from '../../public/images/logo/menu-logo.svg'

// Icon mapping
const iconMap: Record<string, React.ReactNode> = {
  Home: <Home className="w-5 h-5" />,
  Grid: <Grid className="w-5 h-5" />,
  Languages: <Languages className='w-5 h-5' />,
  UserPlus: <UserPlus className='w-5 h-5' />,
  Building2: <Building2 className='w-5 h-5' />,
  MapPinHouse: <MapPinHouse className='w-5 h-5' />,
  Earth: <Earth className='w-5 h-5' />,
  BookOpen: <BookOpen className="w-5 h-5" />,
  Calendar: <Calendar className="w-5 h-5" />,
  User: <User className="w-5 h-5" />,
  FileText: <FileText className="w-5 h-5" />,
  Table: <Table className="w-5 h-5" />,
  PieChart: <PieChart className="w-5 h-5" />,
  Box: <Box className="w-5 h-5" />,
  FileSpreadsheet: <FileSpreadsheet className='w-5 h-5' />,
  Film: <Film className='w-5 h-5' />
};

export default function Sidebar() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const [expandedItems, setExpandedItems] = useState<string[]>([]);

  if (!user) return null;

  // Get filtered navigation based on user role
  const navigationItems = getFilteredNavigation(user.roleId);

  const toggleExpand = (itemId: string) => {
    setExpandedItems((prev) =>
      prev.includes(itemId)
        ? prev.filter((id) => id !== itemId)
        : [...prev, itemId]
    );
  };

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  const isParentActive = (item: NavItem) => {
    if (isActive(item.path)) return true;
    if (item.children) {
      return item.children.some(child => isActive(child.path));
    }
    return false;
  };

  const renderNavItem = (item: NavItem, depth: number = 0) => {
    const hasChildren = item.children && item.children.length > 0;
    const isExpanded = expandedItems.includes(item.id);
    const active = isParentActive(item);

    return (
      <div key={item.id} className="mb-1">
        {hasChildren ? (
          <div>
            <button
              onClick={() => toggleExpand(item.id)}
              className={`w-full flex items-center justify-between px-4 py-3 text-sm font-medium rounded-lg transition-colors ${depth > 0 ? 'ml-4' : ''
                } ${active
                  ? 'bg-blue-50 text-blue-600'
                  : 'text-gray-700 hover:bg-gray-100'
                }`}
            >
              <span className="flex items-center gap-3">
                {item.icon && iconMap[item.icon]}
                <span>{item.title}</span>
              </span>
              {isExpanded ? (
                <ChevronDown className="w-4 h-4" />
              ) : (
                <ChevronRight className="w-4 h-4" />
              )}
            </button>
            {isExpanded && (
              <div className="mt-1 space-y-1">
                {item.children?.map((child) => renderNavItem(child, depth + 1))}
              </div>
            )}
          </div>
        ) : (
            <Link
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-colors ${depth > 0 ? 'ml-4' : ''
                } ${isActive(item.path)
                  ? 'bg-blue-50 text-blue-600'
                  : 'text-gray-700 hover:bg-gray-100'
                }`}
            >
              {item.icon && iconMap[item.icon]}
              <span>{item.title}</span>
            </Link>
        )}
      </div>
    );
  };

  return (
    <div className="w-64 bg-white border-r border-gray-200 h-screen fixed left-0 top-0 overflow-y-auto">
      {/* Logo */}
      <div className="">
        <div className="flex items-center space-x-3">
          <Link to="/" className="block">
            {/* <img
              width={231}
              height={48}
              src={Logo}
              alt="Logo"
            /> */}
            <div style={{ width:'231px',
              height:'48px'}}>
             <h1>
              Career Mentor – E Study Platform
            </h1></div>
          </Link>
        </div>
      </div>

      {/* User Info */}
      {/* <div className="p-4 bg-gray-50 border-b border-gray-200">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
            <span className="text-blue-600 font-semibold text-sm">
              {user.name.charAt(0).toUpperCase()}
            </span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-gray-900 truncate">
              {user.name}
            </p>
            <p className="text-xs text-gray-500 truncate">{user.roleName}</p>
          </div>
        </div>
      </div> */}

      {/* Navigation - MENU Section */}
      <div className="pl-4">
        <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
          MENU
        </h3>
        <nav className="space-y-1">
          {navigationItems
            .filter(item =>
              ['dashboard', 'manage-course', 'course-list', 'work-sheet', 'Manage-Country', 'Manage-State', 'Manage-City', 'Manage-Language', 'Manage-Users', 'films'].includes(item.id)
            )
            .map((item) => renderNavItem(item))}
        </nav>
      </div>

      {/* Navigation - OTHERS Section */}
      {/* <div className="p-4 border-t border-gray-200">
        <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
          OTHERS
        </h3>
        <nav className="space-y-1">
          {navigationItems
            .filter(item =>
              !['dashboard', 'modules', 'manage-course', 'calendar', 'profile'].includes(item.id)
            )
            .map((item) => renderNavItem(item))}
        </nav>
      </div> */}

      {/* Logout Button */}
      {/* <div className="p-4 border-t border-gray-200 absolute bottom-0 w-full bg-white">
        <button
          onClick={logout}
          className="w-full flex items-center gap-3 px-4 py-3 text-sm font-medium text-red-600 hover:bg-red-50 rounded-lg transition-colors"
        >
          <LogOut className="w-5 h-5" />
          <span>Logout</span>
        </button>
      </div> */}
    </div>
  );
}