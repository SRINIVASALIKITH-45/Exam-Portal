import { 
    LayoutDashboard, BookOpen, Compass, 
    BarChart3, Trophy, Library, Target, 
    LogOut, Bell, Sparkles, ShieldCheck
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function StudentSidebar({ activeModule, setActiveModule, handleLogout, user }) {
    const menuItems = [
        { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { id: 'mocks', label: 'Mock Test Center', icon: BookOpen },
        { id: 'practice', label: 'Practice Arena', icon: Compass },
        { id: 'analytics', label: 'Performance Hub', icon: BarChart3 },
        { id: 'leaderboard', label: 'Global Ranking', icon: Trophy },
        { id: 'materials', label: 'Study Library', icon: Library },
        { id: 'goals', label: 'Success Tracker', icon: Target },
        { id: 'notifications', label: 'Alert Center', icon: Bell },
    ];

    return (
        <aside className="sidebar" style={{ 
            width: '100%', 
            background: '#0B0F1A', 
            borderRight: '1px solid rgba(255,255,255,0.03)', 
            height: '100vh', 
            display: 'flex', 
            flexDirection: 'column' 
        }}>
            <div className="sidebar-header" style={{ padding: '2.5rem 1.5rem 2rem' }}>
                <div className="logo-container" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div className="logo-icon" style={{ 
                        background: 'var(--primary)', 
                        width: '32px', 
                        height: '32px', 
                        borderRadius: '10px', 
                        display: 'flex', 
                        alignItems: 'center', 
                        justifyContent: 'center', 
                        color: 'white', 
                        fontWeight: 900,
                        fontSize: '1.1rem'
                    }}>R</div>
                    <span className="logo-text" style={{ fontSize: '1.1rem', letterSpacing: '-0.5px', fontWeight: 800 }}>Ramana Coaching Center</span>
                </div>
            </div>

            <nav className="sidebar-nav" style={{ padding: '0 0.75rem', display: 'flex', flexDirection: 'column', gap: '4px', flex: 1 }}>
                {menuItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = activeModule === item.id;
                    return (
                        <button
                            key={item.id}
                            onClick={() => setActiveModule(item.id)}
                            className={`nav-item ${isActive ? 'active' : ''}`}
                            style={{ 
                                display: 'flex', alignItems: 'center', gap: '12px', padding: '10px 14px', borderRadius: '12px', border: 'none', cursor: 'pointer', textAlign: 'left',
                                background: isActive ? 'rgba(99, 102, 241, 0.08)' : 'transparent',
                                transition: 'all 0.2s ease',
                                position: 'relative'
                            }}
                        >
                            <Icon size={18} style={{ color: isActive ? 'var(--primary)' : 'rgba(255,255,255,0.4)' }} />
                            <span style={{ 
                                fontWeight: isActive ? 600 : 500, 
                                color: isActive ? 'white' : 'rgba(255,255,255,0.5)', 
                                fontSize: '0.9rem' 
                            }}>{item.label}</span>
                            
                            {isActive && (
                                <motion.div 
                                    layoutId="activeTabIndicator"
                                    style={{ position: 'absolute', left: '0', width: '3px', height: '16px', background: 'var(--primary)', borderRadius: '4px' }}
                                />
                            )}
                        </button>
                    );
                })}
            </nav>

            <div className="sidebar-footer" style={{ marginTop: 'auto', padding: '1.5rem 1rem' }}>
                {!user?.is_premium ? (
                    <div style={{ 
                        marginBottom: '1.5rem', padding: '1.2rem', borderRadius: '16px', 
                        background: 'rgba(255,255,255,0.02)', 
                        border: '1px solid rgba(255,255,255,0.05)',
                    }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                            <Sparkles size={16} color="var(--primary)" />
                            <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'white' }}>Pro Access</span>
                        </div>
                        <p style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.4)', marginBottom: '1rem' }}>Get unlimited mocks & AI.</p>
                        <button className="btn-pro-action" style={{ padding: '8px 12px', fontSize: '0.75rem', width: '100%', justifyContent: 'center' }}>Upgrade</button>
                    </div>
                ) : (
                    <div style={{ marginBottom: '1.5rem', padding: '10px 14px', background: 'rgba(16, 185, 129, 0.05)', border: '1px solid rgba(16, 185, 129, 0.1)', display: 'flex', alignItems: 'center', gap: '10px', borderRadius: '12px' }}>
                        <ShieldCheck size={16} style={{ color: 'var(--success)' }} />
                        <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--success)' }}>Premium Status</span>
                    </div>
                )}

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 6px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', overflow: 'hidden' }}>
                        <div style={{ 
                            background: 'var(--primary)', fontWeight: 800, width: '36px', height: '36px', 
                            borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', 
                            color: 'white', flexShrink: 0, fontSize: '0.9rem'
                        }}>{user?.name?.[0]}</div>
                        <div style={{ overflow: 'hidden' }}>
                            <p style={{ color: 'white', fontWeight: 600, fontSize: '0.85rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{user?.name}</p>
                            <p style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{user?.exam_type || 'Aspirant'}</p>
                        </div>
                    </div>
                    <button 
                        onClick={handleLogout} 
                        style={{ 
                            background: 'rgba(255,255,255,0.03)', border: 'none', color: 'rgba(255,255,255,0.4)', 
                            width: '32px', height: '32px', borderRadius: '8px', 
                            display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
                            transition: 'all 0.2s ease'
                        }}
                        onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--error)'; e.currentTarget.style.background = 'rgba(239, 68, 68, 0.1)'; }}
                        onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(255,255,255,0.4)'; e.currentTarget.style.background = 'rgba(255,255,255,0.03)'; }}
                    >
                        <LogOut size={16} />
                    </button>
                </div>
            </div>
        </aside>
    );
}
