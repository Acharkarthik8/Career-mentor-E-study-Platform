import { UserRole } from '../model/enums/UserRoles'

export interface NavItem {
  id: string;
  title: string;
  path: string;
  icon?: string;
  allowedRoles: number[]; // Which roles can see this menu item
  children?: NavItem[];
}

// Define your navigation structure with role-based access
export const navigationItems: NavItem[] = [
  {
    id: 'dashboard',
    title: 'Dashboard',
    path: '/dashboard',
    icon: 'Home',
    allowedRoles: [UserRole.SuperAdmin, UserRole.Admin, UserRole.User],
  },
  {
    id: 'work-sheet',
    title: 'WorkSheet',
    path: '/dashboard/work-sheet',
    icon: 'FileSpreadsheet',
    allowedRoles: [UserRole.User],
  },
  {
    id: 'films',
    title: 'Films',
    path: '/dashboard/films',
    icon: 'Film',
    allowedRoles: [UserRole.User],
  },
  {
    id: 'manage-course',
    title: 'Manage Course',
    path: '/dashboard/manage-course',
    icon: 'BookOpen',
    allowedRoles: [UserRole.SuperAdmin, UserRole.Admin], // Only Admin and Instructor
    // children: [
    //   {
    //     id: 'add-course',
    //     title: 'Add Course',
    //     path: '/dashboard/add-course',
    //     allowedRoles: [UserRole.SuperAdmin, UserRole.Admin, UserRole.User]
    //   },
    //   {
    //     id: 'course-list',
    //     title: 'Course List',
    //     path: '/dashboard/course-list',
    //     allowedRoles: [UserRole.SuperAdmin, UserRole.Admin, UserRole.User],
    //   },
    // ],
  },
  {
    id: 'Manage-Country',
    title: 'Manage Country',
    path: '/dashboard/manage-country',
    icon: 'Earth',
    allowedRoles: [UserRole.SuperAdmin, UserRole.Admin],
  },
  {
    id: 'Manage-State',
    title: 'Manage State',
    path: '/dashboard/manage-state',
    icon: 'MapPinHouse',
    allowedRoles: [UserRole.SuperAdmin, UserRole.Admin],
  },
  {
    id: 'Manage-City',
    title: 'Manage City',
    path: '/dashboard/manage-city',
    icon: 'Building2',
    allowedRoles: [UserRole.SuperAdmin, UserRole.Admin],
  },
  {
    id: 'Manage-Language',
    title: 'Manage Language',
    path: '/dashboard/manage-language',
    icon: 'Languages',
    allowedRoles: [UserRole.SuperAdmin, UserRole.Admin],
  },
  {
    id: 'Manage-Users',
    title: 'Manage Users',
    path: '/dashboard/manage-users',
    icon: 'UserPlus',
    allowedRoles: [UserRole.SuperAdmin, UserRole.Admin],
  },
  // {
  //   id: 'calendar',
  //   title: 'Calendar',
  //   path: '/dashboard/calendar',
  //   icon: 'Calendar',
  //   allowedRoles: [UserRole.SuperAdmin, UserRole.Admin, UserRole.User],
  // },
  // {
  //   id: 'profile',
  //   title: 'User Profile',
  //   path: '/dashboard/profile',
  //   icon: 'User',
  //   allowedRoles: [UserRole.SuperAdmin, UserRole.Admin, UserRole.User],
  // },
  // {
  //   id: 'forms',
  //   title: 'Forms',
  //   path: '/dashboard/forms',
  //   icon: 'FileText',
  //   allowedRoles: [UserRole.SuperAdmin, UserRole.Admin, UserRole.User], // Only Admin
  //   children: [
  //     {
  //       id: 'form-elements',
  //       title: 'Form Elements',
  //       path: '/dashboard/form-elements',
  //       allowedRoles: [UserRole.SuperAdmin, UserRole.Admin, UserRole.User],
  //     },
  //   ],
  // },
  // {
  //   id: 'tables',
  //   title: 'Tables',
  //   path: '/dashboard/tables',
  //   icon: 'Table',
  //   allowedRoles: [UserRole.SuperAdmin, UserRole.Admin, UserRole.User], // Admin and Manager
  //   children: [
  //     {
  //       id: 'basic-tables',
  //       title: 'Basic Tables',
  //       path: '/dashboard/basic-tables',
  //       allowedRoles: [UserRole.SuperAdmin, UserRole.Admin, UserRole.User],
  //     },
  //   ],
  // },
  // {
  //   id: 'pages',
  //   title: 'Pages',
  //   path: '/dashboard/pages',
  //   icon: 'FileText',
  //   allowedRoles: [UserRole.SuperAdmin, UserRole.Admin, UserRole.User],
  //   children: [
  //     {
  //       id: 'blank',
  //       title: 'Blank Page',
  //       path: '/dashboard/blank',
  //       allowedRoles: [UserRole.SuperAdmin, UserRole.Admin, UserRole.User],
  //     },
  //   ],
  // },
  // {
  //   id: 'charts',
  //   title: 'Charts',
  //   path: '/dashboard/charts',
  //   icon: 'PieChart',
  //   allowedRoles: [UserRole.SuperAdmin, UserRole.Admin, UserRole.User], // Admin and Analyst
  //   children: [
  //     {
  //       id: 'line-chart',
  //       title: 'Line Chart',
  //       path: '/dashboard/line-chart',
  //       allowedRoles: [UserRole.SuperAdmin, UserRole.Admin, UserRole.User],
  //     },
  //     {
  //       id: 'bar-chart',
  //       title: 'Bar Chart',
  //       path: '/dashboard/bar-chart',
  //       allowedRoles: [UserRole.SuperAdmin, UserRole.Admin, UserRole.User],
  //     },
  //   ],
  // },
  // {
  //   id: 'ui-elements',
  //   title: 'UI Elements',
  //   path: '/dashboard/ui-elements',
  //   icon: 'Box',
  //   allowedRoles: [UserRole.SuperAdmin, UserRole.Admin, UserRole.User],
  //   children: [
  //     {
  //       id: 'alerts',
  //       title: 'Alerts',
  //       path: '/dashboard/alerts',
  //       allowedRoles: [UserRole.SuperAdmin, UserRole.Admin, UserRole.User],
  //     },
  //     {
  //       id: 'avatars',
  //       title: 'Avatars',
  //       path: '/dashboard/avatars',
  //       allowedRoles: [UserRole.SuperAdmin, UserRole.Admin, UserRole.User],
  //     },
  //     {
  //       id: 'badges',
  //       title: 'Badges',
  //       path: '/dashboard/badge',
  //       allowedRoles: [UserRole.SuperAdmin, UserRole.Admin, UserRole.User],
  //     },
  //     {
  //       id: 'buttons',
  //       title: 'Buttons',
  //       path: '/dashboard/buttons',
  //       allowedRoles: [UserRole.SuperAdmin, UserRole.Admin, UserRole.User],
  //     },
  //     {
  //       id: 'images',
  //       title: 'Images',
  //       path: '/dashboard/images',
  //       allowedRoles: [UserRole.SuperAdmin, UserRole.Admin, UserRole.User],
  //     },
  //     {
  //       id: 'videos',
  //       title: 'Videos',
  //       path: '/dashboard/videos',
  //       allowedRoles: [UserRole.SuperAdmin, UserRole.Admin, UserRole.User],
  //     },
  //   ],
  // },
];

// Helper function to filter navigation items based on user role
export const getFilteredNavigation = (userRoleId: number): NavItem[] => {
  return navigationItems
    .filter((item) => item.allowedRoles.includes(userRoleId))
    .map((item) => ({
      ...item,
      children: item.children
        ? item.children.filter((child) => child.allowedRoles.includes(userRoleId))
        : undefined,
    }))
    .filter((item) => !item.children || item.children.length > 0); // Remove parents with no visible children
};

// Helper function to check if a user has access to a specific route
export const hasAccessToRoute = (path: string, userRoleId: number): boolean => {
  const checkAccess = (items: NavItem[]): boolean => {
    for (const item of items) {
      if (item.path === path && item.allowedRoles.includes(userRoleId)) {
        return true;
      }
      if (item.children && checkAccess(item.children)) {
        return true;
      }
    }
    return false;
  };

  return checkAccess(navigationItems);
};