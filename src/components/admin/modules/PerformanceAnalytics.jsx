import { User, PlayCircle } from 'lucide-react';

export default function PerformanceAnalytics({ data, onViewProfile, onReplay }) {
    return (
        <div className="glass-card">
            <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '1.5rem' }}>Student Performance Results</h3>
            <table>
                <thead><tr><th>Time</th><th>Student</th><th>Exam</th><th>Score</th><th>Performance</th><th style={{textAlign: 'right'}}>Actions</th></tr></thead>
                <tbody>
                    {data.map(r => (
                        <tr key={r.id}>
                            <td style={{ fontSize: '0.8rem' }}>{new Date(r.timestamp).toLocaleString()}</td>
                            <td 
                                style={{ fontWeight: 600, cursor: 'pointer', color: 'var(--primary)' }}
                                onClick={() => onViewProfile(r.user_id)}
                            >
                                {r.name}
                            </td>
                            <td>{r.exam_type}</td>
                            <td style={{ fontWeight: 600 }}>{r.score} / {r.total_questions}</td>
                            <td>
                                <div style={{ width: '100px', height: '6px', background: 'rgba(255,255,255,0.05)', borderRadius: '3px', position: 'relative' }}>
                                    <div style={{ width: `${(r.score / r.total_questions) * 100}%`, height: '100%', background: 'var(--success)', borderRadius: '3px' }}></div>
                                </div>
                            </td>
                            <td style={{ textAlign: 'right' }}>
                                <button 
                                    onClick={() => onReplay(r.id)} 
                                    className="btn-primary"
                                    style={{ background: 'transparent', border: '1px solid var(--glass-border)', color: 'white', padding: '4px 8px', borderRadius: '6px', cursor: 'pointer', fontSize: '0.7rem', width: 'auto', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                                >
                                    <PlayCircle size={12}/> Replay
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
