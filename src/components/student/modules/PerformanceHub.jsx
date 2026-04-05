import { useState, useEffect } from 'react';
import { 
    TrendingUp, Target, Activity, 
    ArrowUpRight, AlertCircle, Calendar 
} from 'lucide-react';
import { Line, Bar, Radar } from 'react-chartjs-2';
import { API_BASE_URL } from '../../../config';

export default function PerformanceHub({ user }) {
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchHistory();
    }, []);

    const fetchHistory = async () => {
        setLoading(true);
        try {
            const res = await fetch(`${API_BASE_URL}/api/dashboard-data?userId=${user.id}`);
            const data = await res.json();
            if (data.success) setHistory(data.recentResults);
        } catch (err) { console.error(err); }
        setLoading(false);
    };

    const chartData = {
        labels: history.map((_, i) => `Test ${i + 1}`).reverse(),
        datasets: [{
            label: 'Accuracy %',
            data: history.map(h => h.accuracy).reverse(),
            borderColor: '#6366f1',
            backgroundColor: 'rgba(99, 102, 241, 0.1)',
            fill: true,
            tension: 0.4
        }]
    };

    if (loading) return <div className="loading-mini">Analyzing your results...</div>;

    return (
        <div className="animate-fade-in">
            <header style={{ marginBottom: '3rem' }}>
                <h2 style={{ fontSize: '2rem', fontWeight: 800 }}>Performance Hub</h2>
                <p style={{ color: 'var(--text-muted)' }}>Analyze your growth through deep data visualization and history tracking.</p>
            </header>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem', marginBottom: '2.5rem' }}>
                <div className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                    <div style={{ padding: '0.8rem', background: 'var(--primary)10', borderRadius: '12px', color: 'var(--primary)' }}>
                        <TrendingUp size={24} />
                    </div>
                    <div>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>Overall Progress</p>
                        <h3 style={{ fontSize: '1.5rem', fontWeight: 800 }}>+12.5% <ArrowUpRight size={18} color="var(--success)" style={{ display: 'inline' }} /></h3>
                    </div>
                </div>
                <div className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                    <div style={{ padding: '0.8rem', background: 'var(--success)10', borderRadius: '12px', color: 'var(--success)' }}>
                        <Target size={24} />
                    </div>
                    <div>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>Average Accuracy</p>
                        <h3 style={{ fontSize: '1.5rem', fontWeight: 800 }}>84%</h3>
                    </div>
                </div>
                <div className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                    <div style={{ padding: '0.8rem', background: 'var(--secondary)10', borderRadius: '12px', color: 'var(--secondary)' }}>
                        <Activity size={24} />
                    </div>
                    <div>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>Global Rank</p>
                        <h3 style={{ fontSize: '1.5rem', fontWeight: 800 }}>#1,242</h3>
                    </div>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
                <div className="glass-card">
                    <h3 style={{ fontSize: '1.2rem', marginBottom: '1.5rem' }}>Accuracy Trend Line</h3>
                    <div style={{ height: '300px' }}>
                        <Line data={chartData} options={{ responsive: true, maintainAspectRatio: false, scales: { y: { beginAtZero: true, max: 100 } } }} />
                    </div>
                </div>

                <div className="glass-card">
                   <h3 style={{ fontSize: '1.2rem', marginBottom: '1.5rem' }}>Weak Topic Breakdown</h3>
                   <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <div style={{ padding: '10px 15px', background: 'rgba(239, 68, 68, 0.05)', borderRadius: '10px', border: '1px solid rgba(239, 68, 68, 0.1)' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--error)' }}>
                                <AlertCircle size={16} /> <span style={{ fontWeight: 700, fontSize: '0.9rem' }}>Time & Distance (QA)</span>
                            </div>
                            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '5px' }}>Accuracy below 40% in last 3 tests.</p>
                        </div>
                        <div style={{ padding: '10px 15px', background: 'rgba(239, 68, 68, 0.05)', borderRadius: '10px', border: '1px solid rgba(239, 68, 68, 0.1)' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--warning)' }}>
                                <AlertCircle size={16} /> <span style={{ fontWeight: 700, fontSize: '0.9rem' }}>Error Spotting (ENG)</span>
                            </div>
                            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '5px' }}>Slowest average time per question (45s).</p>
                        </div>
                   </div>
                </div>
            </div>

            <div className="glass-card" style={{ marginTop: '2.5rem' }}>
                <h3 style={{ fontSize: '1.2rem', marginBottom: '1.5rem' }}>Full History Log</h3>
                <table>
                   <thead><tr><th>Date</th><th>Exam Category</th><th>Score</th><th>Accuracy</th><th>Time Spent</th><th style={{textAlign: 'right'}}>Action</th></tr></thead>
                   <tbody>
                       {history.map((r, i) => (
                           <tr key={i}>
                               <td style={{ fontSize: '0.85rem' }}>{new Date(r.timestamp).toLocaleDateString()}</td>
                               <td>{user.exam_type?.toUpperCase()}</td>
                               <td style={{ fontWeight: 800 }}>{r.score} / {r.total_questions}</td>
                               <td><span className="badge" style={{ background: r.accuracy > 70 ? 'var(--success)10' : 'var(--error)10', color: r.accuracy > 70 ? 'var(--success)' : 'var(--error)', padding: '4px 10px' }}>{Math.round(r.accuracy)}%</span></td>
                               <td style={{ color: 'var(--text-muted)' }}>45m 12s</td>
                               <td style={{ textAlign: 'right' }}><button className="btn-primary" style={{ height: '30px', padding: '0 12px', fontSize: '0.8rem', background: 'rgba(255,255,255,0.02)', color: 'white', border: '1px solid var(--glass-border)', width: 'auto' }}>Review</button></td>
                           </tr>
                       ))}
                   </tbody>
                </table>
            </div>
        </div>
    );
}
