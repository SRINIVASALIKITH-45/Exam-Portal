import { 
    Users, BookOpen, HelpCircle, BarChart3, Bell, LogOut, 
    LayoutDashboard, Trophy
} from 'lucide-react';

export default function Sidebar({ activeModule, setActiveModule, handleLogout }) {
    const menuItems = [
        { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { id: 'leaderboard', label: 'Leaderboard', icon: Trophy },
        { id: 'users', label: 'User Management', icon: Users },
        { id: 'exams', label: 'Exam Management', icon: BookOpen },
        { id: 'questions', label: 'Question Bank', icon: HelpCircle },
        { id: 'results', label: 'Performance', icon: BarChart3 },
        { id: 'notifications', label: 'Notifications', icon: Bell },
    ];

    return (
        <aside style={{ width: '100%', background: 'rgba(15, 23, 42, 0.95)', backdropFilter: 'blur(10px)', borderRight: '1px solid var(--glass-border)', padding: '2rem', display: 'flex', flexDirection: 'column', gap: '2rem', height: '100vh' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ width: '40px', height: '40px', background: 'linear-gradient(135deg, var(--primary), var(--secondary))', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <LayoutDashboard color="white" size={24} />
                </div>
                <h2 style={{ fontSize: '1.2rem', fontWeight: 800 }}>Ramana Coaching Admin</h2>
            </div>

            <nav style={{ display: 'flex', flexDirection: 'column', gap: '8px', flex: 1 }}>
                {menuItems.map(item => (
                    <div 
                        key={item.id} 
                        className={`sidebar-item ${activeModule === item.id ? 'active' : ''}`} 
                        onClick={() => setActiveModule(item.id)}
                        style={{ cursor: 'pointer' }}
                    >
                        <item.icon size={20} />
                        <span>{item.label}</span>
                    </div>
                ))}
            </nav>

            <button onClick={handleLogout} className="sidebar-item" style={{ marginTop: 'auto', border: '1px solid var(--glass-border)', background: 'rgba(239, 68, 68, 0.05)', color: 'var(--error)', width: '100%', display: 'flex', alignItems: 'center', gap: '10px', padding: '12px', borderRadius: '12px' }}>
                <LogOut size={20} />
                <span>Sign Out</span>
            </button>
        </aside>
    );
}
