import { useState, useEffect } from 'react';
import { Plus, Trash2, Edit, Activity, TrendingUp, BookOpen, Clock, Play, Square, Users } from 'lucide-react';
import { motion } from 'framer-motion';
import { API_BASE_URL } from '../../../config';

export default function ExamManagement({ data, fetchData, setActiveModule }) {
    const [showModal, setShowModal] = useState(false);
    const [form, setForm] = useState({ title: '', duration: '', totalMarks: '', category: 'Engineering', startTime: '', endTime: '' });
    const [monitoring, setMonitoring] = useState([]);

    useEffect(() => {
        const interval = setInterval(fetchMonitoring, 5000);
        fetchMonitoring();
        return () => clearInterval(interval);
    }, []);

    const fetchMonitoring = async () => {
        try {
            const res = await fetch(`${API_BASE_URL}/api/admin/live-monitoring`);
            const result = await res.json();
            if (result.success) setMonitoring(result.data);
        } catch(e) {}
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const payload = {
                ...form,
                duration: parseInt(form.duration),
                totalMarks: parseInt(form.totalMarks)
            };
            const res = await fetch(`${API_BASE_URL}/api/admin/exams`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            const result = await res.json();
            if (result.success || res.ok) {
                setShowModal(false);
                setForm({ title: '', duration: '', totalMarks: '', category: 'Engineering', startTime: '', endTime: '' });
                fetchData('exams');
            } else {
                alert(result.error || 'Failed to create exam');
            }
        } catch(e) { console.error(e); }
    };

    const deleteExam = async (examId) => {
        if (!window.confirm('Are you sure you want to delete this exam and all its questions?')) return;
        try {
            await fetch(`${API_BASE_URL}/api/admin/exams/${examId}`, { method: 'DELETE' });
            fetchData('exams');
        } catch(e) {}
    };

    const updateStatus = async (examId, status) => {
        try {
            await fetch(`${API_BASE_URL}/api/admin/exams/${examId}/status`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ status })
            });
            fetchData('exams');
        } catch(e) {}
    };

    return (
        <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {/* Live Monitoring Header */}
            <div className="glass-card" style={{ display: 'flex', gap: '2rem', overflowX: 'auto', padding: '1.5rem' }}>
                <div style={{ minWidth: '150px' }}>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 800, marginBottom: '5px' }}>LIVE SESSIONS</p>
                    <h3 style={{ fontSize: '1.8rem', fontWeight: 900, color: 'var(--primary)' }}>
                        {monitoring.reduce((acc, curr) => acc + curr.activeCount, 0)}
                    </h3>
                </div>
                {monitoring.filter(m => m.activeCount > 0).map(m => (
                    <div key={m.id} style={{ borderLeft: '1px solid var(--glass-border)', paddingLeft: '1.5rem', minWidth: '180px' }}>
                        <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 700, marginBottom: '5px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{m.title}</p>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <div className="activity-dot" style={{ background: 'var(--success)', boxShadow: '0 0 10px var(--success)' }}></div>
                            <span style={{ fontWeight: 800 }}>{m.activeCount} Students</span>
                        </div>
                    </div>
                ))}
            </div>

            <div className="glass-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem', alignItems: 'center' }}>
                    <div>
                        <h3 style={{ fontSize: '1.2rem', fontWeight: 800 }}>Exam Control Center</h3>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Schedule and conduct live examinations</p>
                    </div>
                    <button className="btn-primary" onClick={() => setShowModal(true)} style={{ width: 'auto' }}><Plus size={18}/> New Exam</button>
                </div>
                
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '1.5rem' }}>
                    {data.map(ex => (
                        <div key={ex.id} className="glass-card" style={{ background: 'rgba(255,255,255,0.02)', position: 'relative', overflow: 'hidden' }}>
                            {ex.status === 'Live' && (
                                <div style={{ position: 'absolute', top: '10px', right: '10px', display: 'flex', alignItems: 'center', gap: '5px', background: 'var(--success)20', color: 'var(--success)', padding: '4px 8px', borderRadius: '8px', fontSize: '0.7rem', fontWeight: 800 }}>
                                    <div className="activity-dot" style={{ background: 'var(--success)', width: '6px', height: '6px' }}></div> LIVE
                                </div>
                            )}
                            
                            <div style={{ marginBottom: '1.5rem' }}>
                                <span className="badge" style={{ background: 'var(--primary)15', color: 'var(--primary)' }}>{ex.category}</span>
                            </div>
                            
                            <h4 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '1rem' }}>{ex.title}</h4>
                            
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
                                <div style={{ background: 'rgba(255,255,255,0.02)', padding: '10px', borderRadius: '12px' }}>
                                    <p style={{ fontSize: '0.65rem', color: 'var(--text-muted)', fontWeight: 700 }}>DURATION</p>
                                    <p style={{ fontWeight: 700, fontSize: '0.9rem' }}>{ex.duration} Mins</p>
                                </div>
                                <div style={{ background: 'rgba(255,255,255,0.02)', padding: '10px', borderRadius: '12px' }}>
                                    <p style={{ fontSize: '0.65rem', color: 'var(--text-muted)', fontWeight: 700 }}>TOTAL MARKS</p>
                                    <p style={{ fontWeight: 700, fontSize: '0.9rem' }}>{ex.total_marks} Marks</p>
                                </div>
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '1.5rem', padding: '12px', background: 'rgba(99, 102, 241, 0.05)', borderRadius: '12px', border: '1px solid rgba(99, 102, 241, 0.1)' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.8rem' }}>
                                    <Clock size={14} className="text-primary" />
                                    <span style={{ color: 'var(--text-muted)' }}>Start:</span>
                                    <span style={{ fontWeight: 600 }}>{ex.startTime ? new Date(ex.startTime).toLocaleString() : 'Not set'}</span>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.8rem' }}>
                                    <Clock size={14} style={{ color: 'var(--secondary)' }} />
                                    <span style={{ color: 'var(--text-muted)' }}>End:</span>
                                    <span style={{ fontWeight: 600 }}>{ex.endTime ? new Date(ex.endTime).toLocaleString() : 'Not set'}</span>
                                </div>
                            </div>

                            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                                {ex.status !== 'Live' ? (
                                    <button 
                                        className="btn-primary" 
                                        style={{ flex: 1, justifyContent: 'center', background: 'var(--success)', padding: '10px', minWidth: '100px' }}
                                        onClick={() => updateStatus(ex.id, 'Live')}
                                    >
                                        <Play size={16} /> Go Live
                                    </button>
                                ) : (
                                    <button 
                                        className="btn-primary" 
                                        style={{ flex: 1, justifyContent: 'center', background: 'var(--error)', padding: '10px', minWidth: '100px' }}
                                        onClick={() => updateStatus(ex.id, 'Ended')}
                                    >
                                        <Square size={16} /> End Exam
                                    </button>
                                )}
                                <button 
                                    className="btn-primary" 
                                    style={{ flex: 1, justifyContent: 'center', background: 'rgba(255,255,255,0.05)', color: 'white', border: '1px solid var(--glass-border)', padding: '10px', minWidth: '100px' }}
                                    onClick={() => { setActiveModule('questions'); window.__selectedExam = ex.id; }}
                                >
                                    Questions
                                </button>
                                <button 
                                    className="btn-primary" 
                                    style={{ justifyContent: 'center', background: 'rgba(239,68,68,0.1)', color: 'var(--error)', border: '1px solid rgba(239,68,68,0.3)', padding: '10px', width: 'auto' }}
                                    onClick={() => deleteExam(ex.id)}
                                    title="Delete Exam"
                                >
                                    <Trash2 size={16} />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {showModal && (
                <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(8px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100 }}>
                    <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="glass-card" style={{ width: '500px', background: 'var(--background)', padding: '2.5rem' }}>
                        <h2 style={{ fontSize: '1.5rem', fontWeight: 900, marginBottom: '2rem' }}>Create New Examination</h2>
                        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
                            <div className="input-group">
                                <label>Exam Title</label>
                                <input required placeholder="e.g. UPSC Prelims Mock 1" value={form.title} onChange={e=>setForm({...form, title: e.target.value})} />
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                                <div className="input-group"><label>Duration (min)</label><input type="number" required placeholder="60" value={form.duration} onChange={e=>setForm({...form, duration: e.target.value})} /></div>
                                <div className="input-group"><label>Total Marks</label><input type="number" required placeholder="100" value={form.totalMarks} onChange={e=>setForm({...form, totalMarks: e.target.value})} /></div>
                            </div>
                            <div className="input-group">
                                <label>Category</label>
                                <select value={form.category} onChange={e=>setForm({...form, category: e.target.value})}>
                                    <option>Engineering</option>
                                    <option>Banking</option>
                                    <option>Railway</option>
                                    <option>Civil Services</option>
                                    <option>SSC</option>
                                </select>
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                                <div className="input-group"><label>Window Start</label><input type="datetime-local" value={form.startTime} onChange={e=>setForm({...form, startTime: e.target.value})} /></div>
                                <div className="input-group"><label>Window End</label><input type="datetime-local" value={form.endTime} onChange={e=>setForm({...form, endTime: e.target.value})} /></div>
                            </div>
                            <div style={{ display: 'flex', gap: '15px', marginTop: '1rem' }}>
                                <button type="button" className="btn-primary" style={{ background: 'transparent', border: '1px solid var(--glass-border)', flex: 1 }} onClick={()=>setShowModal(false)}>Cancel</button>
                                <button type="submit" className="btn-primary" style={{ flex: 1 }}>Publish Exam</button>
                            </div>
                        </form>
                    </motion.div>
                </div>
            )}
        </div>
    );
}
