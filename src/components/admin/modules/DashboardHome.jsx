import { motion } from 'framer-motion';
import { 
    Users, BookOpen, HelpCircle, Activity, TrendingUp, 
    PieChart as PieIcon, AlertCircle, Bell, Clock,
    ChevronRight, Zap, ShieldCheck
} from 'lucide-react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
} from 'chart.js';
import { Line, Pie } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale, LinearScale, PointElement, LineElement, 
  Title, Tooltip, Legend, ArcElement
);

const StatCard = ({ label, value, trend, icon: Icon, color }) => (
    <motion.div whileHover={{ scale: 1.02 }} className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: '1.2rem', padding: '1.5rem' }}>
        <div style={{ padding: '0.8rem', background: `${color}15`, borderRadius: '12px', color: color }}>
            <Icon size={20} />
        </div>
        <div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '2px' }}>{label}</p>
            <h2 style={{ fontSize: '1.6rem', fontWeight: 800 }}>{value}</h2>
            {trend && <p style={{ fontSize: '0.75rem', color: trend.startsWith('+') ? 'var(--success)' : 'var(--error)', marginTop: '2px' }}>{trend} wk</p>}
        </div>
    </motion.div>
);

const ActivityFeed = () => (
    <div className="secondary-pane">
        <div className="mini-card" style={{ borderLeft: '4px solid var(--primary)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <h3 style={{ fontSize: '1rem', fontWeight: 700 }}>Live Activity</h3>
                <span className="badge" style={{ background: 'var(--success)15', color: 'var(--success)', fontSize: '0.65rem' }}>Live</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
                {[
                    { user: 'Amit K.', action: 'Started UPSC Mock-1', time: '2m ago', color: 'var(--primary)' },
                    { user: 'Sriya P.', action: 'Completed EAMCET Set', time: '5m ago', color: 'var(--success)' },
                    { user: 'Admin', action: 'Added 50 new questions', time: '12m ago', color: 'var(--warning)' },
                    { user: 'Rohan J.', action: 'Upgraded to Premium', time: '18m ago', color: 'var(--secondary)' },
                ].map((item, i) => (
                    <div key={i} className="activity-item">
                        <div className="activity-dot" style={{ background: item.color }}></div>
                        <div style={{ flex: 1 }}>
                            <p style={{ fontSize: '0.85rem', fontWeight: 600 }}>{item.user}</p>
                            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{item.action}</p>
                        </div>
                        <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{item.time}</span>
                    </div>
                ))}
            </div>
            <button style={{ width: '100%', padding: '10px', marginTop: '1.5rem', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--glass-border)', borderRadius: '10px', color: 'var(--text-muted)', fontSize: '0.8rem', cursor: 'pointer' }}>
                View All Activity
            </button>
        </div>

        <div className="mini-card">
            <h3 style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: '1.2rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <ShieldCheck size={16} color="var(--primary)" /> System Status
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px', fontSize: '0.75rem' }}>
                        <span>Server Load</span>
                        <span style={{ color: 'var(--success)' }}>24%</span>
                    </div>
                    <div style={{ height: '4px', background: 'rgba(255,255,255,0.05)', borderRadius: '10px' }}>
                        <div style={{ width: '24%', height: '100%', background: 'var(--success)', borderRadius: '10px' }}></div>
                    </div>
                </div>
                <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px', fontSize: '0.75rem' }}>
                        <span>Database Queries</span>
                        <span style={{ color: 'var(--primary)' }}>Normal</span>
                    </div>
                </div>
            </div>
        </div>
    </div>
);

export default function DashboardHome({ stats, charts }) {
    return (
        <div className="animate-fade-in laptop-grid">
            {/* Main Content Area */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                {/* Stats Row */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
                    <StatCard label="Total Students" value={stats.totalStudents} trend="+12%" icon={Users} color="#6366f1" />
                    <StatCard label="Live Exams" value={stats.totalExams} trend="+2%" icon={BookOpen} color="#ec4899" />
                    <StatCard label="Total Ques." value={stats.totalQuestions} icon={HelpCircle} color="#8b5cf6" />
                    <StatCard label="Concurrency" value={stats.activeUsers} trend="+5" icon={Activity} color="#10b981" />
                </div>

                {/* Charts Area */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '1.5rem' }}>
                    <div className="glass-card">
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                            <h3 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Growth Matrix</h3>
                            <TrendingUp size={20} color="var(--primary)" />
                        </div>
                        <div style={{ height: '300px' }}>
                            <Line 
                                data={{
                                    labels: charts.registrations.map(d => new Date(d.date).toLocaleDateString()),
                                    datasets: [{
                                        label: 'Daily Users',
                                        data: charts.registrations.map(d => d.count),
                                        borderColor: '#6366f1',
                                        backgroundColor: 'rgba(99, 102, 241, 0.1)',
                                        fill: true,
                                        tension: 0.4
                                    }]
                                }}
                                options={{ 
                                    responsive: true, 
                                    maintainAspectRatio: false, 
                                    plugins: { legend: { display: false } },
                                    scales: { 
                                        y: { grid: { color: 'rgba(255,255,255,0.03)' } },
                                        x: { grid: { display: false } }
                                    }
                                }}
                            />
                        </div>
                    </div>

                    <div className="glass-card">
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                            <h3 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Engagement Split</h3>
                            <PieIcon size={20} color="var(--secondary)" />
                        </div>
                        <div style={{ height: '300px' }}>
                            <Pie 
                                data={{
                                    labels: charts.attempts.map(d => d.exam_type),
                                    datasets: [{
                                        data: charts.attempts.map(d => d.count),
                                        backgroundColor: ['#6366f1', '#ec4899', '#8b5cf6', '#10b981'],
                                        borderWidth: 0
                                    }]
                                }}
                                options={{ responsive: true, maintainAspectRatio: false }}
                            />
                        </div>
                    </div>
                </div>

                {/* Alerts & AI Insights */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
                    <div className="glass-card" style={{ borderLeft: '4px solid var(--error)' }}>
                        <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <AlertCircle size={18} color="var(--error)" /> Critical Monitoring
                        </h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            <div style={{ padding: '12px', background: 'rgba(239, 68, 68, 0.05)', borderRadius: '10px', fontSize: '0.85rem' }}>
                                🚩 <strong>Spike Detected:</strong> 15 students failed "UPSC Logic" in 1 hour.
                            </div>
                            <div style={{ padding: '12px', background: 'rgba(239, 68, 68, 0.05)', borderRadius: '10px', fontSize: '0.85rem' }}>
                                🚩 <strong>Security Check:</strong> Potential duplicate login from IP 192.x.x.x
                            </div>
                        </div>
                    </div>

                    <div className="glass-card" style={{ borderLeft: '4px solid var(--primary)' }}>
                        <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <Zap size={18} color="var(--primary)" /> Smart Suggestions
                        </h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            <div style={{ padding: '12px', background: 'rgba(99, 102, 241, 0.05)', borderRadius: '10px', fontSize: '0.85rem' }}>
                                💡 <strong>Optimization:</strong> Shift mock test start times to 10 AM for 20% better engagement.
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Laptop Sidebar Pane */}
            <ActivityFeed />
        </div>
    );
}
