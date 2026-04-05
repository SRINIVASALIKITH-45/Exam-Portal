import { useState, useEffect } from 'react';
import { 
    Compass, Book, Award, ArrowRight, 
    Check, Play, HelpCircle, Star 
} from 'lucide-react';
import { motion } from 'framer-motion';

const SubjectCard = ({ subject, color, questionsCount, onStart }) => (
    <div className="glass-card" style={{ padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            <div style={{ padding: '0.8rem', background: `${color}20`, borderRadius: '12px', color: color }}>
                <Book size={24} />
            </div>
            <div>
                <h4 style={{ fontSize: '1.1rem', fontWeight: 700 }}>{subject}</h4>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{questionsCount} Available Questions</p>
            </div>
        </div>
        <button 
            onClick={() => onStart(subject)}
            className="btn-primary" 
            style={{ width: '100px', fontSize: '0.85rem', background: 'transparent', border: '1px solid var(--glass-border)' }}
        >
            Explore <ArrowRight size={14} />
        </button>
    </div>
);

export default function PracticeArena({ user }) {
    const [difficulty, setDifficulty] = useState('Medium');
    const [category, setCategory] = useState(user.exam_type || 'Engineering');
    const [questions, setQuestions] = useState([]);
    const [loading, setLoading] = useState(false);

    const getSubjects = () => {
        switch(category) {
            case 'Engineering': return [
                { name: 'Physics', color: '#6366f1' },
                { name: 'Chemistry', color: '#ec4899' },
                { name: 'Mathematics', color: '#f59e0b' }
            ];
            case 'Banking': return [
                { name: 'Quantitative Aptitude', color: '#10b981' },
                { name: 'Logical Reasoning', color: '#8b5cf6' },
                { name: 'English Language', color: '#3b82f6' }
            ];
            case 'Civil Services': return [
                { name: 'History', color: '#ef4444' },
                { name: 'Polity', color: '#f97316' },
                { name: 'Geography', color: '#14b8a6' }
            ];
            default: return [
                { name: 'General Knowledge', color: '#6366f1' },
                { name: 'Analytical Ability', color: '#8b5cf6' }
            ];
        }
    };

    const handleStartPractice = (subject) => {
        alert(`Starting ${difficulty} level practice for ${subject}... (Loading question engine)`);
    };

    return (
        <div className="animate-fade-in">
            <header style={{ marginBottom: '3rem' }}>
                <h2 style={{ fontSize: '2rem', fontWeight: 800 }}>Practice Arena</h2>
                <p style={{ color: 'var(--text-muted)' }}>Sharpen your skills with subject-wise topic drills and difficulty control.</p>
            </header>

            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                    <div className="glass-card">
                        <h3 style={{ fontSize: '1.2rem', marginBottom: '1.5rem' }}>Select Subject</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            {getSubjects().map(s => (
                                <SubjectCard key={s.name} subject={s.name} color={s.color} questionsCount={250} onStart={handleStartPractice} />
                            ))}
                        </div>
                    </div>

                    <div className="glass-card" style={{ background: 'var(--primary)05', border: '1px solid var(--primary)20' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '1rem' }}>
                            <div style={{ padding: '0.8rem', background: 'var(--primary)20', borderRadius: '12px', color: 'var(--primary)' }}>
                                <Star size={24} />
                            </div>
                            <div>
                                <h3 style={{ fontSize: '1.1rem' }}>Daily Challenge Mode</h3>
                                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Special 15-minute blitz for 100 extra points.</p>
                            </div>
                        </div>
                        <button className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>Enter Challenge Area</button>
                    </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <div className="glass-card">
                        <h3 style={{ fontSize: '1rem', marginBottom: '1.5rem' }}>Difficulty Level</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                            {['Easy', 'Medium', 'Hard'].map(level => (
                                <button 
                                    key={level} 
                                    onClick={() => setDifficulty(level)}
                                    className={`badge ${difficulty === level ? 'active' : ''}`}
                                    style={{ 
                                        width: '100%', textAlign: 'left', padding: '12px 18px', 
                                        background: difficulty === level ? 'var(--primary)' : 'rgba(255,255,255,0.02)',
                                        border: '1px solid var(--glass-border)', cursor: 'pointer',
                                        display: 'flex', justifyContent: 'space-between', alignItems: 'center'
                                    }}
                                >
                                    <span>{level}</span>
                                    {difficulty === level && <Check size={16}/>}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="glass-card">
                        <h3 style={{ fontSize: '1rem', marginBottom: '1.5rem' }}>Practice Stats</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                             <div>
                                 <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '5px' }}>
                                     <span style={{ color: 'var(--text-muted)' }}>Topics Mastery</span>
                                     <span>45%</span>
                                 </div>
                                 <div style={{ width: '100%', height: '6px', background: 'rgba(255,255,255,0.05)', borderRadius: '3px' }}>
                                     <div style={{ width: '45%', height: '100%', background: 'var(--primary)' }}></div>
                                 </div>
                             </div>
                             <div>
                                 <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '5px' }}>
                                     <span style={{ color: 'var(--text-muted)' }}>Questions Resolved</span>
                                     <span>1,240</span>
                                 </div>
                                 <div style={{ width: '100%', height: '6px', background: 'rgba(255,255,255,0.05)', borderRadius: '3px' }}>
                                     <div style={{ width: '82%', height: '100%', background: 'var(--success)' }}></div>
                                 </div>
                             </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
