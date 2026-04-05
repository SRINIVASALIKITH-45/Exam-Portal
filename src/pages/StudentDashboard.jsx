import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import StudentSidebar from '../components/student/Sidebar';
import { API_BASE_URL } from '../config';

// Modules
import DashboardHome from '../components/student/modules/DashboardHome';
import MockTestCenter from '../components/student/modules/MockTestCenter';
import PracticeArena from '../components/student/modules/PracticeArena';
import PerformanceHub from '../components/student/modules/PerformanceHub';
import StudyLibrary from '../components/student/modules/StudyLibrary';
import RankingBoard from '../components/student/modules/RankingBoard';
import GoalTracker from '../components/student/modules/GoalTracker';
import NotificationCenter from '../components/student/modules/NotificationCenter';

export default function StudentDashboard() {
    const navigate = useNavigate();
    const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')));
    const [activeModule, setActiveModule] = useState('dashboard');
    const [dashboardData, setDashboardData] = useState(null);
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    useEffect(() => {
        if (!user) {
            navigate('/');
            return;
        }
        fetchDashboardData();
        
        // Close sidebar on module change (mobile)
        setIsSidebarOpen(false);
    }, [user, navigate, activeModule]);

    const fetchDashboardData = async () => {
        try {
            const res = await fetch(`${API_BASE_URL}/api/dashboard-data?userId=${user.id}`);
            const data = await res.json();
            if (data.success) setDashboardData(data);
        } catch (err) { 
            console.error('Dashboard data fetch failed:', err); 
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('user');
        navigate('/');
    };

    const renderModule = () => {
        switch(activeModule) {
            case 'dashboard': return <DashboardHome data={dashboardData} user={user} />;
            case 'mocks': return <MockTestCenter user={user} />;
            case 'practice': return <PracticeArena user={user} />;
            case 'analytics': return <PerformanceHub user={user} />;
            case 'leaderboard': return <RankingBoard user={user} />;
            case 'materials': return <StudyLibrary user={user} />;
            case 'goals': return <GoalTracker user={user} />;
            case 'notifications': return <NotificationCenter user={user} />;
            default: return <DashboardHome data={dashboardData} user={user} />;
        }
    };

    return (
        <div className="admin-layout" style={{ minHeight: '100vh', background: 'var(--background)' }}>
            {/* Mobile Header */}
            <header className="mobile-header">
                <div className="logo-container">
                    <div className="logo-icon">R</div>
                    <span className="logo-text">Ramana Coaching Center</span>
                </div>
                <button 
                    onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                    style={{ background: 'transparent', border: 'none', color: 'white', cursor: 'pointer' }}
                >
                    {isSidebarOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </header>

            {/* Sidebar Drawer for Mobile */}
            <div className={`mobile-sidebar-overlay ${isSidebarOpen ? 'active' : ''}`} onClick={() => setIsSidebarOpen(false)}></div>
            <div className={`mobile-sidebar-drawer ${isSidebarOpen ? 'active' : ''}`}>
                <StudentSidebar activeModule={activeModule} setActiveModule={setActiveModule} handleLogout={handleLogout} user={user} />
            </div>

            {/* Desktop Sidebar */}
            <div className="desktop-sidebar">
                <StudentSidebar activeModule={activeModule} setActiveModule={setActiveModule} handleLogout={handleLogout} user={user} />
            </div>
            
            <main style={{ 
                flex: 1,
                height: '100vh', 
                overflowY: 'auto',
                background: 'radial-gradient(circle at top right, rgba(99, 102, 241, 0.05), transparent 40%)'
            }}>
                <div className="main-content-container">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeModule}
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -15 }}
                            transition={{ duration: 0.3, ease: 'easeOut' }}
                        >
                            {renderModule()}
                        </motion.div>
                    </AnimatePresence>
                </div>
            </main>

            <style dangerouslySetInnerHTML={{ __html: `
                .admin-layout {
                    display: flex;
                }
                .desktop-sidebar {
                    width: 280px;
                    flex-shrink: 0;
                }
                @media (max-width: 1024px) {
                    .admin-layout {
                        flex-direction: column;
                    }
                    .desktop-sidebar {
                        display: none;
                    }
                }
            `}} />
        </div>
    );
}
