import { useState, useEffect } from 'react';
import { Trophy, Medal, Target, TrendingUp, Calendar, Filter } from 'lucide-react';
import { motion } from 'framer-motion';
import { API_BASE_URL } from '../../../config';

export default function Leaderboard() {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [timeframe, setFrame] = useState('All Time');

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        setLoading(true);
        try {
            const res = await fetch(`${API_BASE_URL}/api/admin/leaderboard`);
            const result = await res.json();
            if (result.success) setData(result.data);
        } catch(e) {}
        setLoading(false);
    };

    if (loading) return <div className="loading">Loading rankings...</div>;

    return (
        <div className="animate-fade-in">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem' }}>
                <div>
                   <h2 style={{ fontSize: '1.8rem', fontWeight: 800 }}>Student Leaderboard</h2>
                   <p style={{ color: 'var(--text-muted)' }}>Top performing students based on average accuracy across all attempts.</p>
                </div>
                <div style={{ display: 'flex', gap: '10px' }}>
                    <button onClick={()=>setFrame('Weekly')} className={`badge ${timeframe === 'Weekly' ? 'active' : ''}`} style={{ padding: '8px 16px', background: timeframe === 'Weekly' ? 'var(--primary)' : 'rgba(255,255,255,0.05)', cursor: 'pointer' }}>Weekly</button>
                    <button onClick={()=>setFrame('Monthly')} className={`badge ${timeframe === 'Monthly' ? 'active' : ''}`} style={{ padding: '8px 16px', background: timeframe === 'Monthly' ? 'var(--primary)' : 'rgba(255,255,255,0.05)', cursor: 'pointer' }}>Monthly</button>
                    <button onClick={()=>setFrame('All Time')} className={`badge ${timeframe === 'All Time' ? 'active' : ''}`} style={{ padding: '8px 16px', background: timeframe === 'All Time' ? 'var(--primary)' : 'rgba(255,255,255,0.05)', cursor: 'pointer' }}>All Time</button>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '2rem', marginBottom: '3rem' }}>
                {data.slice(0, 3).map((s, i) => (
                    <motion.div 
                        key={i} 
                        initial={{ y: 20, opacity: 0 }} 
                        animate={{ y: 0, opacity: 1 }} 
                        transition={{ delay: i * 0.1 }}
                        className="glass-card" 
                        style={{ textAlign: 'center', position: 'relative', border: i === 0 ? '2px solid gold' : i === 1 ? '2px solid silver' : '2px solid #cd7f32' }}
                    >
                        <div style={{ position: 'absolute', top: '-15px', left: '50%', transform: 'translateX(-50%)', padding: '4px 12px', background: 'var(--surface)', borderRadius: '20px', border: '1px solid var(--glass-border)', fontSize: '0.8rem', fontWeight: 800 }}>
                            RANK #{i+1}
                        </div>
                        <div style={{ width: '80px', height: '80px', background: 'var(--primary)', borderRadius: '50%', margin: '1rem auto', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', fontWeight: 800 }}>
                            {s.name[0]}
                        </div>
                        <h3>{s.name}</h3>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginBottom: '1rem' }}>{s.roll_number}</p>
                        <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', marginTop: '1rem' }}>
                            <div>
                                <div style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--success)' }}>{Math.round(s.avg_accuracy)}%</div>
                                <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Accuracy</div>
                            </div>
                            <div>
                                <div style={{ fontSize: '1.1rem', fontWeight: 800 }}>{s.tests_taken}</div>
                                <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Attempted</div>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>

            <div className="glass-card">
                <table>
                    <thead><tr><th>Rank</th><th>Student</th><th>Roll Number</th><th>Accuracy</th><th>Tests Taken</th><th style={{textAlign: 'right'}}>Performance</th></tr></thead>
                    <tbody>
                        {data.map((s, i) => (
                            <tr key={i}>
                                <td style={{ fontWeight: 800, color: i < 3 ? 'var(--primary)' : 'white' }}>{i + 1}</td>
                                <td>{s.name}</td>
                                <td>{s.roll_number}</td>
                                <td style={{ fontWeight: 700, color: 'var(--success)' }}>{Math.round(s.avg_accuracy)}%</td>
                                <td>{s.tests_taken}</td>
                                <td style={{ textAlign: 'right' }}>
                                   <div style={{ width: '120px', height: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '4px', display: 'inline-block', overflow: 'hidden' }}>
                                       <div style={{ width: `${s.avg_accuracy}%`, height: '100%', background: 'var(--primary)' }}></div>
                                   </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
