import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Trello, Users, BarChart3, Settings, CircleCheckBig } from 'lucide-react';
import { useEquitask } from '../../context/EquitaskContext';
import { Avatar } from '../ui/Avatar';

export function Sidebar() {
  const { currentUser, project } = useEquitask();

  const navItems = [
    { name: 'Dashboard', icon: LayoutDashboard, path: '/' },
    { name: 'Scrum Board', icon: Trello, path: '/board' },
    { name: 'Team Overview', icon: Users, path: '/members' },
    { name: 'Analytics', icon: BarChart3, path: '/analytics' },
    { name: 'Settings', icon: Settings, path: '/settings' },
  ];

  return (
    <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col h-full shrink-0 transition-all duration-300">
      <div className="p-6 flex items-center space-x-3 text-white">
        <div className="bg-primary rounded-lg p-1.5 shrink-0">
          <CircleCheckBig className="h-6 w-6 text-white" />
        </div>
        <span className="text-xl font-bold tracking-tight">Equitask</span>
      </div>

      <div className="px-6 pb-6">
        <p className="text-xs uppercase font-semibold text-slate-500 tracking-wider mb-2">Workspace</p>
        <p className="text-sm text-slate-300 truncate font-medium">{project.teamName}</p>
      </div>

      <nav className="flex-1 px-4 space-y-1">
        {navItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center space-x-3 px-3 py-2.5 rounded-lg transition-colors ${
                isActive 
                  ? 'bg-primary/10 text-primary font-medium' 
                  : 'hover:bg-slate-800 hover:text-white'
              }`
            }
          >
            <item.icon className="h-5 w-5" />
            <span>{item.name}</span>
          </NavLink>
        ))}
      </nav>

      <div className="p-4 mt-auto border-t border-slate-800">
        <div className="flex items-center space-x-3 px-2 py-2 rounded-lg hover:bg-slate-800 transition-colors cursor-pointer">
          <Avatar src={currentUser.avatarUrl} fallback={currentUser.name[0]} size="sm" />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-white truncate">{currentUser.name}</p>
            <p className="text-xs text-slate-500 truncate capitalize">{currentUser.role}</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
