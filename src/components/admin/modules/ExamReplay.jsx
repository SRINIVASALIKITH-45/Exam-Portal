import { useState, useEffect } from 'react';
import { 
    Clock, CheckCircle, XCircle, ChevronLeft, 
    ChevronRight, Play, Pause, RotateCcw
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { API_BASE_URL } from '../../../config';

export default function ExamReplay({ attemptId, onBack }) {
    const [steps, setSteps] = useState([]);
    const [currentStep, setCurrentStep] = useState(0);
    const [loading, setLoading] = useState(true);
    const [isPlaying, setIsPlaying] = useState(false);

    useEffect(() => {
        fetchReplay();
    }, [attemptId]);

    useEffect(() => {
        let timer;
        if (isPlaying && currentStep < steps.length - 1) {
            timer = setTimeout(() => {
                setCurrentStep(prev => prev + 1);
            }, 1000); // 1 second per step for replay
        } else {
            setIsPlaying(false);
        }
        return () => clearTimeout(timer);
    }, [isPlaying, currentStep, steps.length]);

    const fetchReplay = async () => {
        setLoading(true);
        try {
            const res = await fetch(`${API_BASE_URL}/api/admin/attempts/${attemptId}/replay`);
            const data = await res.json();
            if (data.success) setSteps(data.data);
        } catch(e) {}
        setLoading(false);
    };

    if (loading) return <div className="loading">Initializing Replay Engine...</div>;
    if (steps.length === 0) return <div className="glass-card">No detailed telemetry found for this attempt. (Only available for tests taken after the update).</div>;

    const step = steps[currentStep];

    return (
        <div className="animate-fade-in">
            <button onClick={onBack} className="btn-primary" style={{ background: 'transparent', width: 'auto', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <ChevronLeft size={18}/> Back to Profile
            </button>

            <div className="glass-card" style={{ marginBottom: '2rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                    <h3 style={{ fontSize: '1.2rem' }}>Exam Replay Viewer</h3>
                    <div className="badge" style={{ background: 'var(--primary)20', color: 'var(--primary)' }}>Attempt ID: {attemptId}</div>
                </div>

                <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
                    <div style={{ flex: 1, height: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '4px', overflow: 'hidden', position: 'relative' }}>
                        <div style={{ position: 'absolute', width: `${((currentStep + 1) / steps.length) * 100}%`, height: '100%', background: 'var(--primary)', borderRadius: '4px', transition: 'width 0.3s' }}></div>
                    </div>
                    <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Step {currentStep + 1} of {steps.length}</span>
                </div>

                <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', marginTop: '2rem' }}>
                    <button onClick={() => setCurrentStep(0)} className="btn-primary" style={{ width: 'auto', background: 'transparent' }}><RotateCcw size={18}/></button>
                    <button onClick={() => setCurrentStep(prev => Math.max(0, prev - 1))} className="btn-primary" style={{ width: 'auto', background: 'transparent' }}><ChevronLeft size={18}/></button>
                    <button onClick={() => setIsPlaying(!isPlaying)} className="btn-primary" style={{ width: '60px', height: '60px', borderRadius: '50%', justifyContent: 'center' }}>
                        {isPlaying ? <Pause size={24}/> : <Play size={24}/>}
                    </button>
                    <button onClick={() => setCurrentStep(prev => Math.min(steps.length - 1, prev + 1))} className="btn-primary" style={{ width: 'auto', background: 'transparent' }}><ChevronRight size={18}/></button>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
                <AnimatePresence mode="wait">
                    <motion.div 
                        key={currentStep}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="glass-card" 
                        style={{ minHeight: '300px' }}
                    >
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem' }}>
                            <span className="badge">QUESTION {step.question_id + 1}</span>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <Clock size={16} color="var(--primary)"/> 
                                <span>Time Spent: {Math.round(step.time_spent_ms / 1000)}s</span>
                            </div>
                        </div>

                        <div style={{ padding: '2rem', background: 'rgba(255,255,255,0.01)', borderRadius: '12px', border: '1px solid var(--glass-border)' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '1.5rem' }}>
                                {step.is_correct ? <CheckCircle color="var(--success)" size={32}/> : <XCircle color="var(--error)" size={32}/>}
                                <div>
                                    <h4 style={{ fontSize: '1.2rem' }}>Student selected Option {String.fromCharCode(65 + step.selected_option)}</h4>
                                    <p style={{ color: 'var(--text-muted)' }}>{step.is_correct ? 'Correct Answer' : 'Incorrect Answer'}</p>
                                </div>
                            </div>
                        </div>

                        <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem' }}>
                           <div className="glass-card" style={{ flex: 1, padding: '1rem', background: 'rgba(255,255,255,0.02)', textAlign: 'center' }}>
                               <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Attempt Accuracy</p>
                               <h3 style={{ color: 'var(--primary)' }}>{Math.round(((currentStep + 1) / steps.length) * 100)}% Through</h3>
                           </div>
                        </div>
                    </motion.div>
                </AnimatePresence>

                <div className="glass-card" style={{ height: 'fit-content' }}>
                    <h3 style={{ marginBottom: '1.5rem' }}>Attempt Timeline</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxH: '400px', overflowY: 'auto' }}>
                        {steps.map((s, i) => (
                            <div 
                                key={i} 
                                onClick={() => setCurrentStep(i)}
                                style={{ 
                                    padding: '10px', borderRadius: '8px', cursor: 'pointer', 
                                    background: currentStep === i ? 'var(--primary)20' : 'rgba(255,255,255,0.02)',
                                    border: currentStep === i ? '1px solid var(--primary)' : '1px solid var(--glass-border)',
                                    display: 'flex', justifyContent: 'space-between', alignItems: 'center'
                                }}
                            >
                                <span style={{ fontSize: '0.9rem' }}>Q{s.question_id + 1}</span>
                                <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{Math.round(s.time_spent_ms / 1000)}s</span>
                                    {s.is_correct ? <CheckCircle size={14} color="var(--success)"/> : <XCircle size={14} color="var(--error)"/>}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
