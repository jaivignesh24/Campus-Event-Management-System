import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import { LayoutDashboard, Calendar, Bell, Users, Settings, LogOut } from 'lucide-react';

const DashboardLayout = () => {
  return (
    <div className="flex min-h-screen bg-[#0f172a]">
      {/* Sidebar */}
      <aside className="w-64 glass-card m-4 rounded-3xl overflow-hidden hidden md:flex flex-col border-white/5">
        <div className="p-6">
          <h1 className="text-2xl font-bold neon-text bg-gradient-to-r from-primary to-accent-neon bg-clip-text text-transparent">
            CAMPUS EVENT
          </h1>
        </div>
        
        <nav className="flex-grow px-4 space-y-2">
          <SidebarItem icon={<LayoutDashboard size={20} />} label="Dashboard" to="/dashboard/student" />
          <SidebarItem icon={<Calendar size={20} />} label="My Events" to="/events" />
          <SidebarItem icon={<Users size={20} />} label="Clubs" to="/dashboard/club-activities" />
          <SidebarItem icon={<Bell size={20} />} label="Notifications" to="/dashboard/notifications" />
        </nav>

        <div className="p-4 border-t border-white/5">
          <SidebarItem icon={<Settings size={20} />} label="Settings" to="#" />
          <SidebarItem icon={<LogOut size={20} />} label="Logout" to="/login" />
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-grow p-4 md:p-8 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
};

const SidebarItem = ({ icon, label, to }) => (
  <Link 
    to={to} 
    className="flex items-center gap-3 px-4 py-3 text-gray-400 hover:text-white hover:bg-white/5 rounded-xl transition-all duration-200"
  >
    {icon}
    <span className="font-medium">{label}</span>
  </Link>
);

export default DashboardLayout;
