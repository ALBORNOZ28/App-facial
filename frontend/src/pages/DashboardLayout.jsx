import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Users, ScanFace } from 'lucide-react';
import OrganicBackground from '../components/OrganicBackground';

const navItems = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/personas', icon: Users, label: 'Personas' },
  { to: '/reconocimiento', icon: ScanFace, label: 'Reconocimiento' },
];

const NavLink = ({ to, icon: Icon, label }) => {
  const location = useLocation();
  const isActive = location.pathname.startsWith(to);

  return (
    <Link
      to={to}
      className={`
        flex items-center p-3 rounded-lg transition-colors duration-200
        ${isActive
          ? 'bg-accent/20 text-accent'
          : 'text-text-secondary hover:bg-secondary/50 hover:text-text-primary'
        }
      `}
    >
      <Icon className="mr-4 h-5 w-5" />
      <span className="font-medium">{label}</span>
    </Link>
  );
};

const Sidebar = () => (
  <aside className="w-64 bg-secondary/40 backdrop-blur-lg p-6 flex flex-col rounded-l-2xl border-r border-white/10">
    <h1 className="text-2xl font-bold mb-12 text-text-primary tracking-wider">FACE ID</h1>
    <nav className="flex flex-col space-y-3">
      {navItems.map(item => <NavLink key={item.to} {...item} />)}
    </nav>
  </aside>
);

const DashboardLayout = () => {
  return (
    <div className="relative min-h-screen w-full flex items-center justify-center p-4">
      <OrganicBackground />
      <div className="relative z-10 w-full max-w-screen-xl h-[95vh] flex">
        <Sidebar />
        <main className="flex-1 bg-secondary/40 backdrop-blur-lg rounded-r-2xl overflow-y-auto">
          <div className="p-10">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
