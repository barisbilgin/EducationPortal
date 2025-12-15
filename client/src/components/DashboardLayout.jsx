import React from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
    LayoutDashboard,
    GraduationCap,
    Users,
    BookOpen,
    LogOut,
    Menu,
    X
} from 'lucide-react';

const DashboardLayout = () => {
    const { logout, user } = useAuth();
    const navigate = useNavigate();
    const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const navItems = [
        { path: '/', label: 'Overview', icon: LayoutDashboard },
        { path: '/teachers', label: 'Teachers', icon: Users },
        { path: '/students', label: 'Students', icon: GraduationCap },
        { path: '/lessons', label: 'Lessons', icon: BookOpen },
    ];

    const toggleMobileMenu = () => setMobileMenuOpen(!mobileMenuOpen);

    return (
        <div className="flex h-screen bg-transparent overflow-hidden">
            {/* Sidebar - Desktop */}
            < aside className="hidden md:flex flex-col w-64 glass-panel m-4 mr-2 border border-white/10 shadow-xl z-10" >
                <div className="p-6 flex items-center gap-3">
                    <div className="w-8 h-8 rounded bg-gradient-to-br from-indigo-500 to-pink-500 flex items-center justify-center font-bold text-white">EP</div>
                    <span className="font-heading font-bold text-lg text-white">EducationPortal</span>
                </div>

                <nav className="flex-1 px-4 py-6 space-y-2">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) =>
                                `flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${isActive
                                    ? 'bg-indigo-600/20 text-indigo-400 border border-indigo-500/30'
                                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                                }`
                            }
                        >
                            <item.icon size={20} />
                            <span className="font-medium">{item.label}</span>
                        </NavLink>
                    ))}
                </nav>

                <div className="p-4 border-t border-gray-800">
                    <div className="flex items-center gap-3 px-4 py-3 mb-2">
                        <div className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center text-xs font-bold text-white">U</div>
                        <div className="flex-1 overflow-hidden">
                            <p className="text-sm font-medium text-white truncate">{user?.email}</p>
                            <p className="text-xs text-gray-500">Administrator</p>
                        </div>
                    </div>
                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-3 px-4 py-2 w-full text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
                    >
                        <LogOut size={20} />
                        <span className="font-medium">Sign Out</span>
                    </button>
                </div>
            </aside >

            {/* Mobile Header */}
            < div className="md:hidden fixed top-0 w-full z-20 glass-panel border-x-0 border-t-0 rounded-none p-4 flex justify-between items-center bg-gray-900/90 backdrop-blur-xl" >
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded bg-gradient-to-br from-indigo-500 to-pink-500 flex items-center justify-center font-bold text-white">EP</div>
                    <span className="font-heading font-bold text-lg text-white">Portal</span>
                </div>
                <button onClick={toggleMobileMenu} className="text-white">
                    {mobileMenuOpen ? <X /> : <Menu />}
                </button>
            </div >

            {/* Mobile Menu Overlay */}
            {
                mobileMenuOpen && (
                    <div className="md:hidden fixed inset-0 z-10 bg-gray-900/95 pt-20 px-4">
                        <nav className="space-y-4">
                            {navItems.map((item) => (
                                <NavLink
                                    key={item.path}
                                    to={item.path}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className={({ isActive }) =>
                                        `flex items-center gap-3 px-4 py-4 rounded-lg text-lg transitiion-colors ${isActive
                                            ? 'bg-indigo-600/20 text-indigo-400'
                                            : 'text-gray-400 hover:text-white'
                                        }`
                                    }
                                >
                                    <item.icon size={24} />
                                    <span className="font-medium">{item.label}</span>
                                </NavLink>
                            ))}
                            <button
                                onClick={handleLogout}
                                className="flex items-center gap-3 px-4 py-4 w-full text-red-400 hover:bg-red-500/10 rounded-lg mt-8"
                            >
                                <LogOut size={24} />
                                <span className="font-medium">Sign Out</span>
                            </button>
                        </nav>
                    </div>
                )
            }

            {/* Main Content */}
            <main className="flex-1 m-4 ml-2 glass-panel border border-white/10 shadow-xl overflow-hidden relative flex flex-col">
                <div className="absolute inset-0 bg-gray-900/40 -z-10"></div>
                <div className="flex-1 overflow-auto p-6 md:p-8 pt-20 md:pt-8">
                    <Outlet />
                </div>
            </main>
        </div >
    );
};

export default DashboardLayout;
