import { useState, useEffect } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

// Sidebar
import Sidebar from '../components/admin/Sidebar';

// Modules
import DashboardHome from '../components/admin/modules/DashboardHome';
import UserManagement from '../components/admin/modules/UserManagement';
import ExamManagement from '../components/admin/modules/ExamManagement';
import QuestionBank from '../components/admin/modules/QuestionBank';
import PerformanceAnalytics from '../components/admin/modules/PerformanceAnalytics';
import NotificationCenter from '../components/admin/modules/NotificationCenter';
import StudentProfile from '../components/admin/modules/StudentProfile';
import Leaderboard from '../components/admin/modules/Leaderboard';
import ExamReplay from '../components/admin/modules/ExamReplay';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [activeModule, setActiveModule] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [selectedStudentId, setSelectedStudentId] = useState(null);
  const [selectedReplayId, setSelectedReplayId] = useState(null);
  
  const [stats, setStats] = useState({ totalStudents: 0, totalExams: 0, totalQuestions: 0, activeUsers: 0 });
  const [data, setData] = useState([]);
  const [charts, setCharts] = useState({ registrations: [], attempts: [] });
  const [loading, setLoading] = useState(false);

  const userStr = localStorage.getItem('user');
  if (!userStr) return <Navigate to="/" />;
  const user = JSON.parse(userStr);
  if (user.role !== 'admin') return <Navigate to="/" />;

  useEffect(() => {
    fetchStats();
    if (activeModule === 'dashboard') fetchCharts();
    else fetchData(activeModule);
    
    // Close sidebar on module change (mobile)
    setIsSidebarOpen(false);
  }, [activeModule]);

  const fetchStats = async () => {
    try {
        const res = await fetch('http://localhost:3000/api/admin/stats');
        const result = await res.json();
        if (result.success) setStats(result.stats);
    } catch(e) {}
  };

  const fetchCharts = async () => {
    try {
        const resReg = await fetch('http://localhost:3000/api/admin/charts/registrations');
        const resAtt = await fetch('http://localhost:3000/api/admin/charts/exam-attempts');
        const regData = await resReg.json();
        const attData = await resAtt.json();
        setCharts({ registrations: regData.data || [], attempts: attData.data || [] });
    } catch(e) {}
  };

  const fetchData = async (module) => {
    setLoading(true);
    try {
      const endpoint = `http://localhost:3000/api/admin/${module === 'users' ? 'students' : module}`;
      const res = await fetch(endpoint);
      const result = await res.json();
      if (result.success) setData(result.data);
    } catch(e) { console.error(e); }
    setLoading(false);
  };

  const toggleUserBlock = async (userId, currentStatus) => {
    try {
        const res = await fetch('http://localhost:3000/api/admin/users/toggle-block', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ userId, status: !currentStatus })
        });
        if (res.ok) fetchData('users');
    } catch(e) {}
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/');
  };

  const handleAddUser = async (userData) => {
    try {
        const res = await fetch('http://localhost:3000/api/admin/users', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(userData)
        });
        const result = await res.json();
        if (result.success) fetchData('users');
        else alert(result.error || 'Failed to add user');
    } catch(e) { console.error(e); }
  };

  const handleUpdateUser = async (id, userData) => {
    try {
        const res = await fetch(`http://localhost:3000/api/admin/users/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(userData)
        });
        const result = await res.json();
        if (result.success) fetchData('users');
        else alert(result.error || 'Failed to update user');
    } catch(e) { console.error(e); }
  };

  const handleDeleteUser = async (id) => {
    try {
        const res = await fetch(`http://localhost:3000/api/admin/users/${id}`, {
            method: 'DELETE'
        });
        const result = await res.json();
        if (result.success) fetchData('users');
        else alert(result.error || 'Failed to delete user');
    } catch(e) { console.error(e); }
  };

  const renderModule = () => {
    switch(activeModule) {
        case 'dashboard': return <DashboardHome stats={stats} charts={charts} />;
        case 'users': return (
            <UserManagement 
                data={data} 
                toggleUserBlock={toggleUserBlock} 
                onViewProfile={(id) => { setSelectedStudentId(id); setActiveModule('studentProfile'); }} 
                onAddUser={handleAddUser}
                onUpdateUser={handleUpdateUser}
                onDeleteUser={handleDeleteUser}
            />
        );
        case 'exams': return <ExamManagement data={data} fetchData={fetchData} setActiveModule={setActiveModule} />;
        case 'questions': return <QuestionBank data={data} />;
        case 'results': return <PerformanceAnalytics data={data} onViewProfile={(id) => { setSelectedStudentId(id); setActiveModule('studentProfile'); }} onReplay={(id) => { setSelectedReplayId(id); setActiveModule('replay'); }} />;
        case 'notifications': return <NotificationCenter />;
        case 'studentProfile': return <StudentProfile studentId={selectedStudentId} onBack={() => setActiveModule('users')} setReplayId={setSelectedReplayId} setActiveModule={setActiveModule} />;
        case 'leaderboard': return <Leaderboard />;
        case 'replay': return <ExamReplay attemptId={selectedReplayId} onBack={() => setActiveModule('studentProfile')} />;
        default: return <DashboardHome stats={stats} charts={charts} />;
    }
  };

  return (
    <div className="admin-layout" style={{ minHeight: '100vh', background: 'var(--background)' }}>
        {/* Mobile Header */}
        <header className="mobile-header">
            <div className="logo-container">
                <div className="logo-icon">R</div>
                <span className="logo-text">Ramana Coaching Admin</span>
            </div>
            <button 
                onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                style={{ background: 'transparent', border: 'none', color: 'white', cursor: 'pointer' }}
            >
                {isSidebarOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
        </header>

        {/* Sidebar with Drawer Toggle */}
        <div className={`mobile-sidebar-overlay ${isSidebarOpen ? 'active' : ''}`} onClick={() => setIsSidebarOpen(false)}></div>
        <div className={`mobile-sidebar-drawer ${isSidebarOpen ? 'active' : ''}`}>
            <Sidebar activeModule={activeModule} setActiveModule={setActiveModule} handleLogout={handleLogout} />
        </div>

        {/* Desktop Sidebar */}
        <div className="desktop-sidebar">
            <Sidebar activeModule={activeModule} setActiveModule={setActiveModule} handleLogout={handleLogout} />
        </div>

        <main style={{ 
            flex: 1, 
            marginLeft: 'var(--sidebar-width, 0)', // Handled by CSS/Layout
            transition: 'all 0.3s ease'
        }}>
            <div className="main-content-container">
                {/* Desktop Header */}
                <header className="desktop-only" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem' }}>
                    <div>
                        <h1 style={{ fontSize: '2.2rem', fontWeight: 800 }}>Welcome back, Admin</h1>
                        <p style={{ color: 'var(--text-muted)' }}>Here's what's happening with your platform today.</p>
                    </div>
                    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                        <div className="glass-card" style={{ padding: '8px 16px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>A</div>
                            <span>Super Admin</span>
                        </div>
                    </div>
                </header>

                <AnimatePresence mode="wait">
                    <motion.div 
                        key={activeModule}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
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
            .desktop-only {
                display: flex;
            }
            @media (max-width: 1024px) {
                .desktop-only {
                    display: none;
                }
            }
        `}} />
    </div>
  );
}
