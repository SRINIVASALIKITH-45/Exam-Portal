import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Clock, Lock, ArrowRight, Zap, Calendar, CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { API_BASE_URL } from '../../../config';

const CATEGORIES = ['Engineering', 'Banking', 'Railway', 'Civil Services', 'SSC'];

const getStatusConfig = (test) => {
    const now = new Date();
    const start = test.startTime ? new Date(test.startTime) : null;
    const end   = test.endTime   ? new Date(test.endTime)   : null;

    if (test.status === 'Live') {
        return { label: 'LIVE', btnText: 'Join Live Now', color: 'var(--success)', disabled: false, glow: true };
    }
    if (test.status === 'Ended') {
        return { label: 'ENDED', btnText: 'Exam Ended', color: 'var(--text-muted)', disabled: true, glow: false };
    }
    if (start && now < start) {
        return { label: 'SCHEDULED', btnText: `Starts ${start.toLocaleString()}`, color: '#f59e0b', disabled: true, glow: false };
    }
    if (end && now > end) {
        return { label: 'EXPIRED', btnText: 'Exam Expired', color: 'var(--error)', disabled: true, glow: false };
    }
    // Default: available (no schedule set, status is Scheduled = open practice)
    return { label: null, btnText: 'Start Exam', color: 'var(--primary)', disabled: false, glow: false };
};

const TestCard = ({ test, user, onStart, index }) => {
    const { label, btnText, color, disabled, glow } = getStatusConfig(test);
    const isLocked = !user.isPremium && index >= 3; // first 3 free

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            whileHover={!disabled && !isLocked ? { scale: 1.02, y: -4 } : {}}
            className="glass-card"
            style={{
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                gap: '1rem',
                minHeight: '220px',
                opacity: disabled ? 0.65 : 1,
                cursor: disabled || isLocked ? 'not-allowed' : 'pointer',
                border: label === 'LIVE'
                    ? '1px solid var(--success)'
                    : '1px solid var(--glass-border)',
                boxShadow: glow ? '0 0 24px rgba(34,197,94,0.2)' : 'none',
                transition: 'all 0.3s ease'
            }}
        >
            {/* Status badge */}
            {label && (
                <div style={{
                    position: 'absolute', top: '1rem', right: '1rem',
                    padding: '3px 10px', borderRadius: '20px',
                    fontSize: '0.65rem', fontWeight: 800,
                    background: label === 'LIVE' ? 'rgba(34,197,94,0.15)' : 'rgba(255,255,255,0.05)',
                    color: color,
                    border: `1px solid ${label === 'LIVE' ? 'rgba(34,197,94,0.4)' : 'var(--glass-border)'}`,
                    display: 'flex', alignItems: 'center', gap: '5px'
                }}>
                    {label === 'LIVE' && (
                        <span style={{
                            width: '6px', height: '6px', borderRadius: '50%',
                            background: 'var(--success)',
                            boxShadow: '0 0 6px var(--success)',
                            animation: 'pulse 1.5s infinite'
                        }} />
                    )}
                    {label}
                </div>
            )}

            {/* Icon */}
            <div style={{
                padding: '0.75rem', background: `${color}18`,
                borderRadius: '12px', color, width: 'fit-content'
            }}>
                {isLocked ? <Lock size={20} /> : <BookOpen size={20} />}
            </div>

            {/* Info */}
            <div style={{ flex: 1 }}>
                <h3 style={{ fontSize: '1.05rem', fontWeight: 800, marginBottom: '0.5rem', lineHeight: 1.3 }}>
                    {test.title}
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', color: 'var(--text-muted)', fontSize: '0.8rem' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <Clock size={13} /> {test.duration} Min &bull; {test.total_marks} Marks
                    </span>
                    {test.startTime && label === 'SCHEDULED' && (
                        <span style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#f59e0b' }}>
                            <Calendar size={13} /> Starts: {new Date(test.startTime).toLocaleString()}
                        </span>
                    )}
                    {test.endTime && label === 'LIVE' && (
                        <span style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--success)' }}>
                            <CheckCircle2 size={13} /> Ends: {new Date(test.endTime).toLocaleString()}
                        </span>
                    )}
                    <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <span className="badge" style={{
                            background: 'rgba(255,255,255,0.05)',
                            padding: '2px 8px', borderRadius: '6px', fontSize: '0.7rem'
                        }}>
                            {test.category}
                        </span>
                    </span>
                </div>
            </div>

            <button
                onClick={!disabled && !isLocked ? () => onStart(test) : undefined}
                disabled={disabled || isLocked}
                className="btn-primary"
                style={{
                    justifyContent: 'center',
                    background: disabled || isLocked ? 'rgba(255,255,255,0.04)' : color,
                    color: disabled || isLocked ? 'var(--text-muted)' : 'white',
                    boxShadow: glow ? `0 6px 20px ${color}40` : 'none',
                    cursor: disabled || isLocked ? 'not-allowed' : 'pointer',
                    fontSize: '0.85rem'
                }}
            >
                {isLocked ? <><Lock size={14} /> Upgrade to Unlock</> : <>{btnText} <ArrowRight size={15} /></>}
            </button>
        </motion.div>
    );
};

export default function MockTestCenter({ user }) {
    const navigate = useNavigate();
    const [exams, setExams] = useState([]);
    const [loading, setLoading] = useState(true);
    const [category, setCategory] = useState('Engineering');

    useEffect(() => {
        // Default to student's exam type if set
        if (user?.examType) {
            const match = CATEGORIES.find(c => c.toLowerCase() === user.examType.toLowerCase());
            if (match) setCategory(match);
        }
    }, [user]);

    useEffect(() => {
        fetchExams();
        // Auto-refresh every 30s to catch Live status changes
        const interval = setInterval(fetchExams, 30000);
        return () => clearInterval(interval);
    }, [category]);

    const fetchExams = async () => {
        setLoading(true);
        try {
            const res = await fetch(`${API_BASE_URL}/api/exams?category=${encodeURIComponent(category)}`);
            const result = await res.json();

            if (result.success && result.data.length > 0) {
                setExams(result.data);
            } else {
                // No DB exams yet – show placeholder cards
                setExams(Array.from({ length: 6 }, (_, i) => ({
                    id: `placeholder-${i}`,
                    title: `${category} Mock Test #${i + 1}`,
                    duration: 60,
                    total_marks: 100,
                    category,
                    status: 'Scheduled',
                    startTime: null,
                    endTime: null
                })));
            }
        } catch (err) {
            console.error(err);
        }
        setLoading(false);
    };

    const handleStart = (test) => {
        // Placeholder tests open legacy bank; DB tests navigate by id
        if (String(test.id).startsWith('placeholder')) {
            const legacyMap = { Engineering: 'eamcet', Banking: 'banking', SSC: 'police' };
            const key = legacyMap[category] || 'eamcet';
            navigate('/exam-session', { state: { examId: key, title: test.title } });
        } else {
            navigate('/exam-session', { state: { examId: test.id, title: test.title } });
        }
    };

    return (
        <div className="animate-fade-in">
            <header style={{ marginBottom: '2.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
                <div>
                    <h2 style={{ fontSize: '2rem', fontWeight: 800 }}>Mock Test Center</h2>
                    <p style={{ color: 'var(--text-muted)', marginTop: '0.3rem' }}>
                        Live and scheduled exams from your instructors.
                    </p>
                </div>

                {!user?.isPremium && (
                    <motion.div
                        whileHover={{ scale: 1.02 }}
                        className="glass-card"
                        style={{ padding: '1rem 1.5rem', background: 'var(--primary)10', border: '1px solid var(--primary)30', display: 'flex', alignItems: 'center', gap: '15px' }}
                    >
                        <div>
                            <p style={{ fontSize: '0.75rem', color: 'var(--primary)', fontWeight: 700 }}>PREMIUM PLAN</p>
                            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Unlock all exams</p>
                        </div>
                        <button className="btn-primary" style={{ padding: '8px 16px', fontSize: '0.85rem', width: 'auto' }}>
                            <Zap size={14} /> Upgrade
                        </button>
                    </motion.div>
                )}
            </header>

            {/* Category Tabs */}
            <div style={{ display: 'flex', gap: '10px', marginBottom: '2rem', overflowX: 'auto', paddingBottom: '0.5rem' }}>
                {CATEGORIES.map(cat => (
                    <button
                        key={cat}
                        onClick={() => setCategory(cat)}
                        style={{
                            padding: '9px 20px', borderRadius: '30px', fontSize: '0.85rem',
                            fontWeight: 600, cursor: 'pointer', whiteSpace: 'nowrap',
                            transition: 'all 0.2s',
                            background: category === cat ? 'var(--primary)' : 'rgba(255,255,255,0.04)',
                            color: category === cat ? 'white' : 'var(--text-muted)',
                            border: `1px solid ${category === cat ? 'var(--primary)' : 'var(--glass-border)'}`
                        }}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            {loading ? (
                <div className="loading-mini">Loading exams...</div>
            ) : (
                <>
                    {exams.filter(e => e.status === 'Live').length > 0 && (
                        <div style={{
                            marginBottom: '1.5rem', padding: '12px 18px',
                            background: 'rgba(34,197,94,0.08)', border: '1px solid rgba(34,197,94,0.3)',
                            borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '10px',
                            color: 'var(--success)', fontSize: '0.9rem', fontWeight: 700
                        }}>
                            <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--success)', boxShadow: '0 0 8px var(--success)', animation: 'pulse 1.5s infinite' }} />
                            {exams.filter(e => e.status === 'Live').length} Live exam{exams.filter(e => e.status === 'Live').length > 1 ? 's' : ''} happening right now!
                        </div>
                    )}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem' }}>
                        {exams.map((test, i) => (
                            <TestCard key={test.id} test={test} user={user} onStart={handleStart} index={i} />
                        ))}
                    </div>
                </>
            )}
        </div>
    );
}
