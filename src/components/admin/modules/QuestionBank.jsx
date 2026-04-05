import { useState, useEffect } from 'react';
import { Plus, Upload, HelpCircle } from 'lucide-react';
import Papa from 'papaparse';
import { API_BASE_URL } from '../../../config';

export default function QuestionBank({ data: exams }) {
    const examId = window.__selectedExam || (exams.length > 0 ? exams[0].id : null);
    const [questions, setQuestions] = useState([]);
    const [showUpload, setShowUpload] = useState(false);

    const [showSingleEntry, setShowSingleEntry] = useState(false);
    const [qForm, setQForm] = useState({ text: '', a: '', b: '', c: '', d: '', correct: 0, subject: 'General', difficulty: 'Medium' });

    useEffect(() => {
        if (examId) fetchQuestions();
    }, [examId]);

    const fetchQuestions = async () => {
        try {
            const res = await fetch(`${API_BASE_URL}/api/admin/questions?examId=${examId}`);
            const result = await res.json();
            if (result.success) setQuestions(result.data);
        } catch(e) {}
    };

    const handleSingleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await fetch(`${API_BASE_URL}/api/admin/questions`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ examId, ...qForm })
            });
            if (res.ok) { 
                setShowSingleEntry(false); 
                setQForm({ text: '', a: '', b: '', c: '', d: '', correct: 0, subject: 'General', difficulty: 'Medium' });
                fetchQuestions(); 
            }
        } catch(e) {}
    };

    const handleFileUpload = (e) => {
        const file = e.target.files[0];
        Papa.parse(file, {
            header: true,
            skipEmptyLines: true,
            complete: async (results) => {
                const formatted = results.data.map(q => ({
                    text: q.question, a: q.option_a, b: q.option_b, c: q.option_c, d: q.option_d, correct: parseInt(q.correct), subject: q.subject, difficulty: q.difficulty
                }));
                const res = await fetch(`${API_BASE_URL}/api/admin/questions/bulk`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ examId, questions: formatted })
                });
                if (res.ok) { setShowUpload(false); fetchQuestions(); }
            }
        });
    };

    return (
        <div className="glass-card animate-fade-in">
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem', alignItems: 'center' }}>
                <div>
                   <h3 style={{ fontSize: '1.2rem', fontWeight: 800 }}>Question Repository</h3>
                   <div style={{ display: 'flex', gap: '10px', marginTop: '5px', alignItems: 'center' }}>
                        <span className="badge" style={{ background: 'var(--primary)15', color: 'var(--primary)' }}>ID: {examId}</span>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', fontWeight: 500 }}>{questions.length} total questions</p>
                   </div>
                </div>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <button className="btn-primary" style={{ background: 'rgba(16, 185, 129, 0.1)', color: 'var(--success)', border: '1px solid var(--success)30', width: 'auto' }} onClick={() => setShowUpload(true)}><Upload size={18}/> Bulk CSV</button>
                    <button className="btn-primary" style={{ width: 'auto' }} onClick={() => setShowSingleEntry(true)}><Plus size={18}/> Add Question</button>
                </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                {questions.length === 0 && (
                    <div className="glass-card" style={{ textAlign: 'center', padding: '4rem', background: 'rgba(255,255,255,0.01)' }}>
                        <HelpCircle size={48} color="var(--text-muted)" style={{ margin: '0 auto 1.5rem', opacity: 0.3 }} />
                        <h4 style={{ color: 'var(--text-muted)' }}>No questions yet. Upload a CSV or add one manually.</h4>
                    </div>
                )}
                {questions.map((q, i) => (
                    <div key={q.id} className="glass-card" style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid var(--glass-border)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.2rem', alignItems: 'center' }}>
                            <div style={{ display: 'flex', gap: '10px' }}>
                                <span className="badge" style={{ background: q.difficulty === 'Hard' ? 'var(--error)20' : q.difficulty === 'Medium' ? 'var(--warning)20' : 'var(--success)20', color: q.difficulty === 'Hard' ? 'var(--error)' : q.difficulty === 'Medium' ? 'var(--warning)' : 'var(--success)' }}>{q.difficulty}</span>
                                <span className="badge" style={{ background: 'rgba(255,255,255,0.05)', color: 'var(--text-muted)' }}>{q.subject}</span>
                            </div>
                        </div>
                        <p style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '1.5rem', lineHeight: 1.5 }}>
                            <span style={{ color: 'var(--primary)', marginRight: '10px' }}>Q{i+1}.</span> {q.question_text}
                        </p>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
                            {[q.option_a, q.option_b, q.option_c, q.option_d].map((opt, optIdx) => (
                                <div key={optIdx} style={{ 
                                    padding: '12px 16px', 
                                    background: q.correct_answer === optIdx ? 'var(--success)10' : 'rgba(255,255,255,0.02)', 
                                    borderRadius: '12px', fontSize: '0.95rem',
                                    border: q.correct_answer === optIdx ? '1px solid var(--success)40' : '1px solid var(--glass-border)',
                                    display: 'flex', gap: '12px', alignItems: 'center'
                                }}>
                                    <div style={{ width: '24px', height: '24px', borderRadius: '50%', background: q.correct_answer === optIdx ? 'var(--success)' : 'rgba(255,255,255,0.1)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem', fontWeight: 800 }}>
                                        {String.fromCharCode(65 + optIdx)}
                                    </div>
                                    <span style={{ color: q.correct_answer === optIdx ? 'white' : 'var(--text-muted)', fontWeight: q.correct_answer === optIdx ? 600 : 400 }}>{opt}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>

            {showUpload && (
                <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(10px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100 }}>
                    <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="glass-card" style={{ width: '450px', background: 'var(--background)', textAlign: 'center', padding: '3rem' }}>
                        <div style={{ width: '60px', height: '60px', background: 'var(--primary)15', borderRadius: '15px', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
                            <Upload size={32} />
                        </div>
                        <h3 style={{ fontSize: '1.5rem', fontWeight: 900 }}>Bulk CSV Upload</h3>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '10px', marginBottom: '2.5rem', lineHeight: 1.6 }}>
                            CSV format: <code style={{ color: 'var(--primary)' }}>question, option_a, option_b, option_c, option_d, correct(0-3), subject, difficulty</code>
                        </p>
                        <input type="file" accept=".csv" onChange={handleFileUpload} style={{ marginBottom: '2rem', padding: '10px', background: 'rgba(255,255,255,0.02)', borderRadius: '10px', border: '1px solid var(--glass-border)' }} />
                        <button className="btn-primary" style={{ background: 'transparent', border: '1px solid var(--glass-border)', width: '100%', justifyContent: 'center' }} onClick={() => setShowUpload(false)}>Cancel</button>
                    </motion.div>
                </div>
            )}

            {showSingleEntry && (
                <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(10px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100 }}>
                    <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="glass-card" style={{ width: '600px', background: 'var(--background)', padding: '3rem', maxHeight: '90vh', overflowY: 'auto' }}>
                        <h2 style={{ fontSize: '1.8rem', fontWeight: 900, marginBottom: '2rem' }}>Add Individual Question</h2>
                        <form onSubmit={handleSingleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            <div className="input-group">
                                <label>Question Text</label>
                                <textarea required value={qForm.text} onChange={e=>setQForm({...qForm, text: e.target.value})} style={{ minHeight: '100px', paddingLeft: '15px' }} placeholder="Enter the full question here..."></textarea>
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                                <div className="input-group"><label>Option A</label><input required value={qForm.a} onChange={e=>setQForm({...qForm, a: e.target.value})} placeholder="Option A" /></div>
                                <div className="input-group"><label>Option B</label><input required value={qForm.b} onChange={e=>setQForm({...qForm, b: e.target.value})} placeholder="Option B" /></div>
                                <div className="input-group"><label>Option C</label><input required value={qForm.c} onChange={e=>setQForm({...qForm, c: e.target.value})} placeholder="Option C" /></div>
                                <div className="input-group"><label>Option D</label><input required value={qForm.d} onChange={e=>setQForm({...qForm, d: e.target.value})} placeholder="Option D" /></div>
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                                <div className="input-group">
                                    <label>Correct Option</label>
                                    <select value={qForm.correct} onChange={e=>setQForm({...qForm, correct: parseInt(e.target.value)})} style={{ paddingLeft: '15px' }}>
                                        <option value={0}>Option A</option>
                                        <option value={1}>Option B</option>
                                        <option value={2}>Option C</option>
                                        <option value={3}>Option D</option>
                                    </select>
                                </div>
                                <div className="input-group">
                                    <label>Difficulty</label>
                                    <select value={qForm.difficulty} onChange={e=>setQForm({...qForm, difficulty: e.target.value})} style={{ paddingLeft: '15px' }}>
                                        <option>Easy</option>
                                        <option>Medium</option>
                                        <option>Hard</option>
                                    </select>
                                </div>
                            </div>
                            <div className="input-group">
                                <label>Subject / Topic</label>
                                <input required value={qForm.subject} onChange={e=>setQForm({...qForm, subject: e.target.value})} placeholder="e.g. Physics, Quantitative Aptitude" />
                            </div>
                            <div style={{ display: 'flex', gap: '1.5rem', marginTop: '1rem' }}>
                                <button type="button" className="btn-primary" style={{ background: 'transparent', border: '1px solid var(--glass-border)', flex: 1, justifyContent: 'center' }} onClick={()=>setShowSingleEntry(false)}>Cancel</button>
                                <button type="submit" className="btn-primary" style={{ flex: 1, justifyContent: 'center' }}>Save Question</button>
                            </div>
                        </form>
                    </motion.div>
                </div>
            )}
        </div>
    );
}
