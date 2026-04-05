import { useState, useEffect } from 'react';
import { 
    Target, Calendar, CheckCircle, 
    TrendingUp, Plus, Trash2, Award 
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function GoalTracker({ user }) {
    const [goals, setGoals] = useState([
        { id: 1, target: 85, category: 'JEE Mains', deadline: '2024-06-15', status: 'active', progress: 65 },
        { id: 2, target: 90, category: 'Quant Practice', deadline: '2024-05-10', status: 'completed', progress: 100 }
    ]);
    const [showAdd, setShowAdd] = useState(false);
    
    // Form State
    const [target, setTarget] = useState('');
    const [category, setCategory] = useState(user.exam_type || 'Engineering');
    const [deadline, setDeadline] = useState('');

    const handleAddGoal = () => {
        if (!target || !deadline) return;
        setGoals([...goals, { 
            id: Date.now(), 
            target: parseInt(target), 
            category, 
            deadline, 
            status: 'active', 
            progress: 0 
        }]);
        setShowAdd(false);
        setTarget('');
    };

    return (
        <div className="animate-fade-in">
            <header style={{ marginBottom: '3rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                   <h2 style={{ fontSize: '2rem', fontWeight: 800 }}>Goal Tracker</h2>
                   <p style={{ color: 'var(--text-muted)' }}>Set your targets and stay focused on your exam journey.</p>
                </div>
                <button 
                    onClick={() => setShowAdd(!showAdd)}
                    className="btn-primary" 
                    style={{ padding: '12px 20px', gap: '8px' }}
                >
                    <Plus size={18} /> {showAdd ? 'Close' : 'Set New Goal'}
                </button>
            </header>

            {showAdd && (
                <div className="glass-card" style={{ marginBottom: '2.5rem', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem', alignItems: 'flex-end', border: '1px solid var(--primary)30' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Target Score %</label>
                        <input type="number" value={target} onChange={(e) => setTarget(e.target.value)} style={{ padding: '10px', background: 'rgba(255,255,255,0.02)', border: '1px solid var(--glass-border)', borderRadius: '8px', color: 'white' }} />
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Category</label>
                        <select value={category} onChange={(e) => setCategory(e.target.value)} style={{ padding: '10px', background: 'rgba(255,255,255,0.02)', border: '1px solid var(--glass-border)', borderRadius: '8px', color: 'white' }}>
                            <option value="Engineering">Engineering</option>
                            <option value="Banking">Banking</option>
                            <option value="Railway">Railway</option>
                            <option value="Civil Services">Civil Services</option>
                        </select>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Deadline</label>
                        <input type="date" value={deadline} onChange={(e) => setDeadline(e.target.value)} style={{ padding: '10px', background: 'rgba(255,255,255,0.02)', border: '1px solid var(--glass-border)', borderRadius: '8px', color: 'white' }} />
                    </div>
                    <button onClick={handleAddGoal} className="btn-primary" style={{ height: '42px', justifyContent: 'center' }}>Launch Goal</button>
                </div>
            )}

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem' }}>
                {goals.map(goal => (
                    <div key={goal.id} className="glass-card" style={{ borderLeft: `4px solid ${goal.status === 'completed' ? 'var(--success)' : 'var(--primary)'}` }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                            <div style={{ padding: '0.6rem', background: goal.status === 'completed' ? 'var(--success)10' : 'var(--primary)10', borderRadius: '10px', color: goal.status === 'completed' ? 'var(--success)' : 'var(--primary)' }}>
                                <Target size={20} />
                            </div>
                            <span className="badge" style={{ fontSize: '0.7rem', height: '24px', opacity: 0.7 }}>{goal.category}</span>
                        </div>
                        
                        <h4 style={{ fontSize: '1.2rem', fontWeight: 800, marginBottom: '0.5rem' }}>{goal.target}% Accuracy Target</h4>
                        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '5px' }}>
                            <Calendar size={14} /> Deadline: {goal.deadline}
                        </p>

                        <div style={{ marginBottom: '1.5rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '8px' }}>
                                <span style={{ color: 'var(--text-muted)' }}>Progress</span>
                                <span style={{ color: 'white', fontWeight: 700 }}>{goal.progress}%</span>
                            </div>
                            <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '4px' }}>
                                <div style={{ width: `${goal.progress}%`, height: '100%', background: goal.status === 'completed' ? 'var(--success)' : 'var(--primary)', borderRadius: '4px' }}></div>
                            </div>
                        </div>

                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            {goal.status === 'completed' ? (
                                <div style={{ color: 'var(--success)', display: 'flex', alignItems: 'center', gap: '5px', fontSize: '0.9rem', fontWeight: 700 }}>
                                    <Award size={16} /> Goal Achieved!
                                </div>
                            ) : (
                                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Trending: <span style={{ color: 'var(--success)' }}>+5% this week</span></p>
                            )}
                            <button 
                                onClick={() => setGoals(goals.filter(g => g.id !== goal.id))}
                                style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.2)', cursor: 'pointer', transition: 'color 0.2s' }}
                                onMouseEnter={(e) => e.target.style.color = 'var(--error)'}
                                onMouseLeave={(e) => e.target.style.color = 'rgba(255,255,255,0.2)'}
                            >
                                <Trash2 size={16} />
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
