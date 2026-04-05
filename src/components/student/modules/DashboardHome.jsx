import { motion } from 'framer-motion';
import { 
    Zap, Target, TrendingUp, Award, 
    ArrowRight, CheckCircle, Clock, AlertCircle,
    Calendar, ChevronRight, Sparkles, BookOpen,
    Trophy, Star
} from 'lucide-react';
import {
  Chart as ChartJS, CategoryScale, LinearScale, 
  PointElement, LineElement, Title, Tooltip, 
  Filler, Legend,
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale, LinearScale, PointElement, LineElement, 
  Title, Tooltip, Filler, Legend
);

const StatCardMini = ({ label, value, icon: Icon, color }) => (
    <div className="mini-card" style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '1.2rem' }}>
        <div style={{ padding: '0.6rem', background: `${color}15`, borderRadius: '10px', color: color }}>
            <Icon size={18} />
        </div>
        <div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.75rem', fontWeight: 600 }}>{label}</p>
            <p style={{ fontSize: '1.1rem', fontWeight: 800 }}>{value}</p>
        </div>
    </div>
);

export default function DashboardHome({ data, user }) {
    if (!data) return (
        <div className="loading-mini">
            <div className="spinner"></div>
            <span>Architecting your success path...</span>
        </div>
    );

    const { stats, recentResults } = data;

    const chartData = {
        labels: recentResults.slice().reverse().map(res => new Date(res.timestamp).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })),
        datasets: [{
            fill: true,
            label: 'Accuracy %',
            data: recentResults.slice().reverse().map(res => res.accuracy),
            borderColor: '#6366f1',
            backgroundColor: 'rgba(99, 102, 241, 0.1)',
            tension: 0.4,
            pointRadius: 4,
            pointBackgroundColor: '#6366f1',
        }],
    };

    const chartOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
            y: { beginAtZero: true, max: 100, grid: { color: 'rgba(255, 255, 255, 0.03)' } },
            x: { grid: { display: false } }
        }
    };

    return (
        <div className="animate-fade-in laptop-grid">
            {/* Main Area */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
                <header>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                        <span style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--primary)', letterSpacing: '1.5px' }}>STUDENT COMMAND CENTER</span>
                        <div style={{ height: '1px', width: '30px', background: 'var(--primary)30' }}></div>
                    </div>
                    <h1 style={{ fontSize: '2.5rem', fontWeight: 900, letterSpacing: '-1px' }}>Keep Pushing, {user.name.split(' ')[0]}!</h1>
                </header>

                <div className="glass-card" style={{ padding: '2rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                        <h3 style={{ fontSize: '1.2rem', fontWeight: 800 }}>Performance Velocity</h3>
                        <span className="badge" style={{ background: 'var(--primary)15', color: 'var(--primary)' }}>Accuracy Trend</span>
                    </div>
                    <div style={{ height: '320px' }}>
                        <Line data={chartData} options={chartOptions} />
                    </div>
                </div>

                <div className="glass-card">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                        <h3 style={{ fontSize: '1.2rem', fontWeight: 800 }}>Recent Exam Performance</h3>
                        <button style={{ background: 'transparent', border: 'none', color: 'var(--primary)', fontWeight: 700, fontSize: '0.85rem', cursor: 'pointer' }}>
                            View History <ChevronRight size={16} />
                        </button>
                    </div>
                    
                    {recentResults.length > 0 ? (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            {recentResults.map((res, i) => (
                                <div key={i} style={{ background: 'rgba(255,255,255,0.02)', padding: '1.2rem', borderRadius: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', border: '1px solid rgba(255,255,255,0.03)' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                                        <div style={{ width: '40px', height: '40px', background: res.accuracy >= 70 ? 'var(--success)15' : 'var(--error)15', borderRadius: '10px', color: res.accuracy >= 70 ? 'var(--success)' : 'var(--error)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                            {res.accuracy >= 70 ? <CheckCircle size={20} /> : <AlertCircle size={20} />}
                                        </div>
                                        <div>
                                            <h4 style={{ fontWeight: 700, fontSize: '0.95rem' }}>{res.score} Marks Achieved</h4>
                                            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{new Date(res.timestamp).toLocaleDateString()} • {Math.floor(res.duration_seconds / 60)}m</span>
                                        </div>
                                    </div>
                                    <div style={{ textAlign: 'right' }}>
                                        <div style={{ fontSize: '1.2rem', fontWeight: 900, color: res.accuracy >= 70 ? 'var(--success)' : 'var(--error)' }}>{Math.round(res.accuracy)}%</div>
                                        <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 800 }}>Accuracy</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div style={{ padding: '3rem', textAlign: 'center' }}>
                            <Zap size={30} style={{ color: 'var(--text-muted)', marginBottom: '1rem' }} />
                            <p style={{ color: 'var(--text-muted)' }}>Your test results will appear here.</p>
                        </div>
                    )}
                </div>
            </div>

            {/* Sidebar Pane (Laptop Only) */}
            <div className="secondary-pane">
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <div className="mini-card" style={{ textAlign: 'center' }}>
                        <Zap size={20} color="#f59e0b" style={{ margin: '0 auto 8px' }} />
                        <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 600 }}>STREAK</p>
                        <p style={{ fontSize: '1.2rem', fontWeight: 900 }}>{stats.streak} Days</p>
                    </div>
                    <div className="mini-card" style={{ textAlign: 'center' }}>
                        <Trophy size={20} color="#ec4899" style={{ margin: '0 auto 8px' }} />
                        <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 600 }}>POINTS</p>
                        <p style={{ fontSize: '1.2rem', fontWeight: 900 }}>{user.points || 0}</p>
                    </div>
                </div>

                <div className="mini-card" style={{ background: 'linear-gradient(135deg, var(--primary)15, var(--accent)10)', border: '1px solid var(--primary)30' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1rem' }}>
                        <Sparkles size={18} color="var(--primary)" />
                        <h4 style={{ fontSize: '0.9rem', fontWeight: 800 }}>Smart AI Suggestion</h4>
                    </div>
                    <p style={{ fontSize: '0.85rem', lineHeight: 1.5, color: 'rgba(255,255,255,0.8)' }}>
                        Your accuracy in <strong>Thermodynamics</strong> is high, but your speed is lagging. Try the 'Rapid Fire' set to improve.
                    </p>
                    <button className="btn-primary" style={{ width: '100%', marginTop: '1.5rem', justifyContent: 'center', padding: '10px', fontSize: '0.8rem' }}>
                        Optimize Speed <ArrowRight size={16} />
                    </button>
                </div>

                <div className="mini-card">
                    <h4 style={{ fontSize: '0.9rem', fontWeight: 800, marginBottom: '1.5rem' }}>Next Success Milestone</h4>
                    <div style={{ marginBottom: '1.5rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '0.75rem' }}>
                            <span style={{ color: 'var(--text-muted)' }}>Level 5 Achiever</span>
                            <span style={{ fontWeight: 700 }}>85%</span>
                        </div>
                        <div style={{ height: '6px', background: 'rgba(255,255,255,0.05)', borderRadius: '10px' }}>
                            <div style={{ width: '85%', height: '100%', background: 'linear-gradient(90deg, var(--primary), var(--accent))', borderRadius: '10px' }}></div>
                        </div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '10px', background: 'rgba(255,255,255,0.02)', borderRadius: '10px' }}>
                        <Star size={16} color="var(--warning)" />
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>150 pts until next rank</span>
                    </div>
                </div>

                <div className="mini-card">
                    <h4 style={{ fontSize: '0.9rem', fontWeight: 800, marginBottom: '1.2rem' }}>Daily Target</h4>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        {[
                            { lab: 'Complete 1 Mock', done: true },
                            { lab: 'Review 5 Mistakes', done: false },
                            { lab: 'Practice 20 QM', done: false },
                        ].map((t, i) => (
                            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <div style={{ width: '16px', height: '16px', borderRadius: '4px', border: `1.5px solid ${t.done ? 'var(--success)' : 'var(--glass-border)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', background: t.done ? 'var(--success)20' : 'transparent' }}>
                                    {t.done && <CheckCircle size={10} color="var(--success)" />}
                                </div>
                                <span style={{ fontSize: '0.8rem', color: t.done ? 'var(--text-muted)' : 'white' }}>{t.lab}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
