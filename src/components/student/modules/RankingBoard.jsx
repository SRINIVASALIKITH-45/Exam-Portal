import { useState, useEffect } from 'react';
import { 
    Trophy, Medal, Star, Target, 
    TrendingUp, User, LayoutDashboard, 
    Clock, Activity 
} from 'lucide-react';
import { motion } from 'framer-motion';
import { API_BASE_URL } from '../../../config';

export default function RankingBoard({ user }) {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchRankings();
    }, []);

    const fetchRankings = async () => {
        setLoading(true);
        try {
            const res = await fetch(`${API_BASE_URL}/api/leaderboard`);
            const result = await res.json();
            if (result.success) setData(result.data);
        } catch(e) {}
        setLoading(false);
    };

    if (loading) return <div className="loading-mini">Calculating global rankings...</div>;

    const currentUserRank = data.findIndex(s => s.name === user.name) + 1;

    return (
        <div className="animate-fade-in">
            <header style={{ marginBottom: '3rem' }}>
                <h2 style={{ fontSize: '2rem', fontWeight: 800 }}>Global Leaderboard</h2>
                <p style={{ color: 'var(--text-muted)' }}>See where you stand among thousands of aspirants worldwide.</p>
            </header>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <div className="glass-card" style={{ textAlign: 'center', position: 'relative', border: '1px solid var(--primary)30' }}>
                        <div style={{ position: 'absolute', top: '-15px', left: '50%', transform: 'translateX(-50%)', padding: '5px 15px', background: 'var(--primary)', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 800 }}>
                            YOUR RANK
                        </div>
                        <div style={{ fontSize: '4rem', fontWeight: 800, color: 'var(--primary)', margin: '1rem 0' }}>
                            {currentUserRank > 0 ? `#${currentUserRank}` : 'Unranked'}
                        </div>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Percentile: <span style={{ color: 'white', fontWeight: 700 }}>92nd</span></p>
                    </div>

                    <div className="glass-card">
                        <h3 style={{ fontSize: '1rem', marginBottom: '1.5rem' }}>Top Achievements</h3>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                             <div className="badge" style={{ display: 'flex', alignItems: 'center', gap: '5px', background: 'var(--primary)10', color: 'var(--primary)' }}><Trophy size={14}/> Speed Master</div>
                             <div className="badge" style={{ display: 'flex', alignItems: 'center', gap: '5px', background: 'var(--success)10', color: 'var(--success)' }}><Star size={14}/> Accuracy Elite</div>
                             <div className="badge" style={{ display: 'flex', alignItems: 'center', gap: '5px', background: 'var(--warning)10', color: 'var(--warning)' }}><TrendingUp size={14}/> Most Improved</div>
                        </div>
                    </div>
                </div>

                <div className="glass-card">
                    <h3 style={{ fontSize: '1.2rem', marginBottom: '1.5rem' }}>Global Standings</h3>
                    <table>
                        <thead><tr><th>Rank</th><th>Candidate</th><th>Points</th><th>Streak</th><th style={{textAlign: 'right'}}>Progress</th></tr></thead>
                        <tbody>
                            {data.map((s, i) => (
                                <tr key={i} style={{ background: s.name === user.name ? 'rgba(99, 102, 241, 0.05)' : 'transparent' }}>
                                    <td style={{ fontWeight: 800, color: i < 3 ? 'var(--primary)' : 'white' }}>
                                        {i === 0 ? '🏆' : i === 1 ? '🥈' : i === 2 ? '🥉' : i + 1}
                                    </td>
                                    <td style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                        <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'var(--primary)30', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.7rem', fontWeight: 800 }}>{s.name[0]}</div>
                                        <div>
                                            <div style={{ fontWeight: 600 }}>{s.name}</div>
                                            <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>JEE Mains Track</div>
                                        </div>
                                    </td>
                                    <td style={{ fontWeight: 800, color: 'var(--primary)' }}>{s.points}</td>
                                    <td><span className="badge" style={{ background: 'var(--warning)10', color: 'var(--warning)' }}>🔥 {s.streak}</span></td>
                                    <td style={{ textAlign: 'right' }}>
                                        <div style={{ width: '100px', height: '6px', background: 'rgba(255,255,255,0.05)', borderRadius: '3px', position: 'relative', display: 'inline-block' }}>
                                            <div style={{ width: `${Math.min((s.points / 5000) * 100, 100)}%`, height: '100%', background: 'var(--primary)', borderRadius: '3px' }}></div>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
