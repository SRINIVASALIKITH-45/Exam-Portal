import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
    User, Mail, Hash, BookOpen, Target, 
    Zap, Clock, TrendingUp, AlertCircle, 
    ChevronLeft, PlayCircle
} from 'lucide-react';
import { Line, Radar } from 'react-chartjs-2';
import { API_BASE_URL } from '../../../config';

export default function StudentProfile({ studentId, onBack, setReplayId, setActiveModule }) {
    const [profile, setProfile] = useState(null);
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchProfile();
    }, [studentId]);

    const fetchProfile = async () => {
        setLoading(true);
        try {
            const resP = await fetch(`${API_BASE_URL}/api/admin/students/${studentId}/profile`);
            const resH = await fetch(`${API_BASE_URL}/api/admin/students/${studentId}/history`);
            const dataP = await resP.json();
            const dataH = await resH.json();
            if (dataP.success) setProfile(dataP.profile);
            if (dataH.success) setHistory(dataH.data);
        } catch(e) {}
        setLoading(false);
    };

    if (loading) return <div className="loading">Loading detailed profile...</div>;
    if (!profile) return <div>Student not found.</div>;

    const healthColor = profile.healthScore > 75 ? 'var(--success)' : profile.healthScore > 50 ? 'var(--warning)' : 'var(--error)';

    return (
        <div className="animate-fade-in">
            <button onClick={onBack} className="btn-primary" style={{ background: 'transparent', width: 'auto', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <ChevronLeft size={18}/> Back to Management
            </button>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem' }}>
                {/* Profile Card */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                    <div className="glass-card" style={{ textAlign: 'center' }}>
                        <div style={{ width: '100px', height: '100px', background: 'var(--primary)', borderRadius: '50%', margin: '0 auto 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2.5rem', fontWeight: 800 }}>
                            {profile.name[0]}
                        </div>
                        <h2 style={{ fontSize: '1.5rem', marginBottom: '4px' }}>{profile.name}</h2>
                        <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>{profile.roll_number}</p>
                        
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', textAlign: 'left', background: 'rgba(255,255,255,0.02)', padding: '1rem', borderRadius: '12px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.9rem' }}><Mail size={16} color="var(--primary)"/> {profile.email}</div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.9rem' }}><BookOpen size={16} color="var(--primary)"/> {profile.exam_type?.toUpperCase()}</div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.9rem' }}><Hash size={16} color="var(--primary)"/> Joined {new Date(profile.created_at).toLocaleDateString()}</div>
                        </div>
                    </div>

                    <div className="glass-card" style={{ border: `1px solid ${healthColor}40` }}>
                        <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '8px' }}><Zap size={18} color={healthColor}/> Student Health Score</h3>
                        <div style={{ position: 'relative', height: '150px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <div style={{ fontSize: '3.5rem', fontWeight: 800, color: healthColor }}>{profile.healthScore}</div>
                            <div style={{ position: 'absolute', bottom: 0, width: '100%', height: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '4px', overflow: 'hidden' }}>
                                <div style={{ width: `${profile.healthScore}%`, height: '100%', background: healthColor }}></div>
                            </div>
                        </div>
                        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '1rem', textAlign: 'center' }}>Based on Accuracy, Speed & Consistency</p>
                    </div>
                </div>

                {/* Performance Analytics */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem' }}>
                        <div className="glass-card" style={{ padding: '1rem' }}>
                            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Exams Taken</p>
                            <h3 style={{ fontSize: '1.5rem' }}>{profile.examsAttempted}</h3>
                        </div>
                        <div className="glass-card" style={{ padding: '1rem' }}>
                            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Avg Accuracy</p>
                            <h3 style={{ fontSize: '1.5rem', color: 'var(--success)' }}>{Math.round(profile.avgAccuracy)}%</h3>
                        </div>
                        <div className="glass-card" style={{ padding: '1rem' }}>
                            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Avg Score</p>
                            <h3 style={{ fontSize: '1.5rem' }}>{Math.round(profile.avgScore)}</h3>
                        </div>
                        <div className="glass-card" style={{ padding: '1rem' }}>
                            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Time Spent</p>
                            <h3 style={{ fontSize: '1.5rem' }}>{Math.round(profile.totalTimeSeconds / 60)}m</h3>
                        </div>
                    </div>

                    <div className="glass-card">
                        <h3 style={{ marginBottom: '1.5rem' }}>Performance Progress Trend</h3>
                        <div style={{ height: '250px' }}>
                            <Line 
                                data={{
                                    labels: history.map((_, i) => `Test ${i+1}`),
                                    datasets: [{
                                        label: 'Accuracy %',
                                        data: history.map(h => h.accuracy),
                                        borderColor: 'var(--primary)',
                                        backgroundColor: 'rgba(99, 102, 241, 0.1)',
                                        fill: true,
                                        tension: 0.4
                                    }]
                                }}
                                options={{ responsive: true, maintainAspectRatio: false, scales: { y: { beginAtZero: true, max: 100 } } }}
                            />
                        </div>
                    </div>

                    <div className="glass-card">
                        <h3 style={{ marginBottom: '1.5rem' }}>Recent Test Details</h3>
                        <table>
                            <thead><tr><th>Exam</th><th>Score</th><th>Accuracy</th><th>Date</th><th style={{textAlign: 'right'}}>Action</th></tr></thead>
                            <tbody>
                                {history.map(h => (
                                    <tr key={h.id}>
                                        <td>{h.exam_type}</td>
                                        <td>{h.score} / {h.total_questions}</td>
                                        <td><span className="badge" style={{ background: h.accuracy > 70 ? 'var(--success)20' : 'var(--error)20', color: h.accuracy > 70 ? 'var(--success)' : 'var(--error)' }}>{Math.round(h.accuracy)}%</span></td>
                                        <td style={{ fontSize: '0.8rem' }}>{new Date(h.timestamp).toLocaleDateString()}</td>
                                        <td style={{ textAlign: 'right' }}>
                                            <button onClick={() => { setReplayId(h.id); setActiveModule('replay'); }} className="btn-primary" style={{ padding: '6px 12px', width: 'auto', fontSize: '0.8rem', background: 'rgba(255,255,255,0.05)', color: 'white', border: '1px solid var(--glass-border)' }}>
                                                <PlayCircle size={14}/> Replay
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}
