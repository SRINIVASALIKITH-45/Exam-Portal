import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate, Navigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LogOut, Timer, BookOpen, CheckCircle, 
  ChevronRight, ArrowLeft, Send, 
  HelpCircle, AlertCircle, LayoutDashboard
} from 'lucide-react';

// Pages
import AuthPage from './pages/AuthPage';
import AdminDashboard from './pages/AdminDashboard';
import StudentDashboard from './pages/StudentDashboard';
import { API_BASE_URL } from './config';

// --- STUDENT COMPONENTS ---

const ExamPage = ({ user }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { examId, title } = location.state || { examId: 'jeemains', title: 'Mock Test' };

  const [examData, setExamData] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [timeLeft, setTimeLeft] = useState(3600); 
  const [startTime] = useState(Date.now());
  const [questionStartTime, setQuestionStartTime] = useState(Date.now());
  const [timeSpentPerQ, setTimeSpentPerQ] = useState([]);

  useEffect(() => {
    if (examId && !isNaN(examId)) {
      fetch(`${API_BASE_URL}/api/sessions/join`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: user.id, examId })
      });
    }


    fetch(`${API_BASE_URL}/api/questions?type=${examId || 'jeemains'}`)
      .then(res => res.json())
      .then(data => {
        setExamData(data);
        setAnswers(new Array(data.questions.length).fill(null));
        setTimeSpentPerQ(new Array(data.questions.length).fill(0));
        if (data.duration) setTimeLeft(data.duration);
      });

  }, [examId]);

  useEffect(() => {
    if (timeLeft <= 0) handleSubmit();
    const timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft]);

  const handleNav = (newIdx) => {
    const now = Date.now();
    const spent = now - questionStartTime;
    const updatedTimes = [...timeSpentPerQ];
    updatedTimes[currentIdx] += spent;
    setTimeSpentPerQ(updatedTimes);
    setQuestionStartTime(now);
    setCurrentIdx(newIdx);
  };

  const handleSubmit = async () => {
    const now = Date.now();
    const totalDurationSeconds = Math.floor((now - startTime) / 1000);
    
    const lastSpent = now - questionStartTime;
    const finalTimes = [...timeSpentPerQ];
    finalTimes[currentIdx] += lastSpent;

    const detailedAttempts = answers.map((ans, idx) => ({
        questionIdx: idx,
        selectedOption: ans,
        isCorrect: ans === examData.questions[idx].correct,
        timeSpentMs: finalTimes[idx]
    }));

    const res = await fetch(`${API_BASE_URL}/api/submit`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ 
        type: examId || 'jeemains', 
        answers, 
        userId: user.id,
        durationSeconds: totalDurationSeconds,
        detailedAttempts: detailedAttempts
      })
    });
    const result = await res.json();
    navigate('/results', { state: { result } });
  };

  if (!examData) return <div className="loading">Initializing Secure Exam Environment...</div>;

  const currentQ = examData.questions[currentIdx];
  const formatTime = (s) => `${Math.floor(s/60)}:${(s%60).toString().padStart(2, '0')}`;

  return (
    <div className="animate-fade-in" style={{ maxWidth: '1280px', margin: '0 auto', padding: '2rem' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem', borderBottom: '1px solid var(--glass-border)', paddingBottom: '1.5rem' }}>
        <div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 800 }}>{title}</h1>
          <p style={{ color: 'var(--text-muted)' }}>Attempting session as <span style={{ color: 'var(--primary)', fontWeight: 600 }}>{user.name}</span></p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
            <div className="glass-card" style={{ padding: '0.5rem 1.5rem', display: 'flex', alignItems: 'center', gap: '10px', color: timeLeft < 300 ? 'var(--error)' : 'var(--primary)', border: '1px solid var(--primary)30' }}>
               <Timer size={20} /> <span style={{ fontWeight: 800, fontSize: '1.4rem' }}>{formatTime(timeLeft)}</span>
            </div>
            <button onClick={() => navigate('/dashboard')} style={{ background: 'rgba(239, 68, 68, 0.1)', border: 'none', color: 'var(--error)', padding: '10px 20px', borderRadius: '10px', cursor: 'pointer', fontWeight: 700 }}>Quit Exam</button>
        </div>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '2.5rem' }}>
        <div className="glass-card" style={{ padding: '3rem' }}>
          <div style={{ marginBottom: '2.5rem' }}>
            <span className="badge" style={{ background: 'var(--primary)10', color: 'var(--primary)', marginBottom: '1rem', display: 'inline-block' }}>QUESTION {currentIdx + 1} OF {examData.questions.length}</span>
            <h2 style={{ fontSize: '1.8rem', fontWeight: 700, lineHeight: 1.4 }}>{currentQ.text}</h2>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
            {currentQ.options.map((opt, i) => (
              <button 
                key={i}
                className={`option-btn ${answers[currentIdx] === i ? 'selected' : ''}`}
                onClick={() => {
                  const newAns = [...answers];
                  newAns[currentIdx] = i;
                  setAnswers(newAns);
                }}
                style={{
                  display: 'flex', alignItems: 'center', gap: '1.5rem', padding: '1.2rem 2rem', borderRadius: '16px',
                  background: answers[currentIdx] === i ? 'rgba(99, 102, 241, 0.1)' : 'rgba(255,255,255,0.02)',
                  border: answers[currentIdx] === i ? '2px solid var(--primary)' : '1px solid var(--glass-border)',
                  color: answers[currentIdx] === i ? 'white' : 'var(--text-muted)', cursor: 'pointer', textAlign: 'left', transition: 'all 0.2s'
                }}
              >
                <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: answers[currentIdx] === i ? 'var(--primary)' : 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', color: 'white' }}>
                    {String.fromCharCode(65 + i)}
                </div>
                <span style={{ fontSize: '1.1rem', fontWeight: 500 }}>{opt}</span>
              </button>
            ))}
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '4rem' }}>
            <button className="btn-secondary" disabled={currentIdx === 0} onClick={() => handleNav(currentIdx - 1)} style={{ background: 'transparent', border: '1px solid var(--glass-border)', color: 'white', padding: '12px 25px', borderRadius: '12px', cursor: 'pointer' }}>Previous</button>
            {currentIdx < examData.questions.length - 1 ? 
              <button className="btn-primary" onClick={() => handleNav(currentIdx + 1)}>Save & Next</button> :
              <button className="btn-primary" style={{ background: 'var(--success)' }} onClick={handleSubmit}><Send size={18} /> Finish Exam</button>
            }
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div className="glass-card">
              <h3 style={{ marginBottom: '1.5rem', fontSize: '1.1rem', fontWeight: 700 }}>Question Status</h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '12px' }}>
                {answers.map((ans, i) => (
                  <button 
                    key={i} 
                    onClick={() => handleNav(i)}
                    style={{ 
                      width: '45px', height: '45px', borderRadius: '10px', border: 'none', cursor: 'pointer',
                      background: currentIdx === i ? 'var(--primary)' : (ans !== null ? 'var(--success)60' : 'rgba(255,255,255,0.05)'),
                      color: 'white', fontWeight: 800, transition: 'all 0.2s', fontSize: '0.9rem',
                      boxShadow: currentIdx === i ? '0 0 15px rgba(99, 102, 241, 0.4)' : 'none'
                    }}
                  >
                    {i + 1}
                  </button>
                ))}
              </div>
              <div style={{ marginTop: '2rem', display: 'flex', flexWrap: 'wrap', gap: '15px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                      <div style={{ width: '12px', height: '12px', background: 'var(--primary)', borderRadius: '3px' }}></div> Current
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                      <div style={{ width: '12px', height: '12px', background: 'var(--success)60', borderRadius: '3px' }}></div> Answered
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                      <div style={{ width: '12px', height: '12px', background: 'rgba(255,255,255,0.05)', borderRadius: '3px' }}></div> Unvisited
                  </div>
              </div>
            </div>
            
            <div className="glass-card" style={{ background: 'var(--primary)05', border: '1px solid var(--primary)20' }}>
                <div style={{ display: 'flex', gap: '15px', color: 'var(--primary)' }}>
                    <HelpCircle size={24} />
                    <div>
                        <h4 style={{ fontSize: '0.9rem', fontWeight: 700 }}>Pro Tip</h4>
                        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '5px' }}>Don't spend more than 2 minutes on a single question. Flag it and move on!</p>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

const ResultsPage = ({ user }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const result = location.state?.result || { score: 0, total: 0, accuracy: 0 };

  return (
    <div className="animate-fade-in" style={{ textAlign: 'center', maxWidth: '800px', margin: '4rem auto' }}>
        <div className="glass-card" style={{ padding: '4rem' }}>
            <div style={{ width: '80px', height: '80px', background: 'var(--success)20', borderRadius: '50%', color: 'var(--success)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 2rem' }}>
                <CheckCircle size={48} />
            </div>
            <h1 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '1rem' }}>Exam Completed!</h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', marginBottom: '3rem' }}>Great job, {user.name}. Your results have been processed securely.</p>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginBottom: '3rem' }}>
                <div className="glass-card" style={{ background: 'rgba(255,255,255,0.02)' }}>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Final Score</p>
                    <h2 style={{ fontSize: '3rem', fontWeight: 800, color: 'var(--primary)' }}>{result.score} / {result.total}</h2>
                </div>
                <div className="glass-card" style={{ background: 'rgba(255,255,255,0.02)' }}>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Accuracy</p>
                    <h2 style={{ fontSize: '3rem', fontWeight: 800, color: 'var(--secondary)' }}>{Math.round(result.accuracy)}%</h2>
                </div>
            </div>

            <button onClick={() => navigate('/dashboard')} className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                Return to Dashboard
            </button>
        </div>
    </div>
  );
};

// --- MAIN APP ---

function App() {
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')));

  return (
    <Router>
      <div className="app-container">
        <Routes>
          <Route path="/" element={<AuthPage />} />
          
          <Route path="/dashboard" element={
            user ? <StudentDashboard /> : <Navigate to="/" />
          } />

          <Route path="/exams" element={<Navigate to="/dashboard" />} />
          
          <Route path="/exam-session" element={
            user ? <ExamPage user={user} /> : <Navigate to="/" />
          } />
          
          <Route path="/results" element={
            user ? <ResultsPage user={user} /> : <Navigate to="/" />
          } />

          <Route path="/admin-dashboard" element={<AdminDashboard />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
