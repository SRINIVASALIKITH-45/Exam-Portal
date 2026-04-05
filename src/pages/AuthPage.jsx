import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  AlertCircle, CheckCircle, Mail, Lock, 
  User, Hash, GraduationCap, ArrowRight,
  ShieldCheck, Zap, Sparkles, Globe, 
  ArrowLeft
} from 'lucide-react';
import { API_BASE_URL } from '../config';

export default function AuthPage() {
  const [activeTab, setActiveTab] = useState('student_login');
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [roll, setRoll] = useState('');
  const [examType, setExamType] = useState('');
  
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleStudentLogin = async (e) => {
    e.preventDefault();
    setError(''); setSuccess(''); setIsLoading(true);
    try {
      const res = await fetch(`${API_BASE_URL}/api/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      localStorage.setItem('user', JSON.stringify(data.user));
      navigate('/dashboard');
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleStudentSignup = async (e) => {
    e.preventDefault();
    setError(''); setSuccess(''); setIsLoading(true);
    try {
      const res = await fetch(`${API_BASE_URL}/api/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password, roll, examType })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setSuccess('Registration successful! Please login.');
      setTimeout(() => {
        setActiveTab('student_login');
        setSuccess('');
      }, 2000);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAdminLogin = async (e) => {
    e.preventDefault();
    setError(''); setSuccess(''); setIsLoading(true);
    try {
      const res = await fetch(`${API_BASE_URL}/api/admin/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      localStorage.setItem('user', JSON.stringify(data.user));
      navigate('/admin-dashboard');
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const fader = {
    hidden: { opacity: 0, y: 15 },
    visible: (i) => ({ 
      opacity: 1, 
      y: 0, 
      transition: { delay: i * 0.1, duration: 0.5, ease: 'easeOut' } 
    }),
    exit: { opacity: 0, y: -10, transition: { duration: 0.2 } }
  };

  return (
    <div className="auth-layout-pro">
      {/* Visual Section */}
      <div className="auth-visual-pro">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          style={{ position: 'relative', zIndex: 10 }}
        >
          <div className="logo-container" style={{ marginBottom: '4rem' }}>
            <div className="logo-icon" style={{ scale: '1.2' }}>R</div>
            <h1 className="logo-text" style={{ fontSize: '1.6rem' }}>Ramana Coaching Center</h1>
          </div>
          
          <h2 style={{ fontSize: '4rem', fontWeight: 900, lineHeight: 1.05, marginBottom: '2.5rem', letterSpacing: '-2px' }}>
            Your Journey <br/> to <span style={{ color: 'var(--primary)', textShadow: '0 0 30px var(--primary-glow)' }}>Success</span> Starts Here.
          </h2>
          <p style={{ fontSize: '1.25rem', color: 'var(--text-muted)', marginBottom: '5rem', maxWidth: '550px', lineHeight: 1.7 }}>
            Experience the most advanced government exam simulator. Real-time patterns, deep analytics, and pro-level preparation.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '2.5rem' }}>
            {[
              { icon: Zap, title: 'Extreme Accuracy', desc: '99% match with actual exam patterns.' },
              { icon: ShieldCheck, title: 'Enterprise Security', desc: 'Proctored environment for authentic testing.' },
              { icon: Globe, title: 'Across India', desc: 'Comprehensive coverage of regional and central exams.' }
            ].map((item, i) => (
              <motion.div 
                key={i}
                custom={i}
                variants={fader}
                initial="hidden"
                animate="visible"
                style={{ display: 'flex', gap: '20px', alignItems: 'center' }}
              >
                <div style={{ padding: '15px', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--glass-border)', borderRadius: '18px', color: 'var(--primary)' }}>
                  <item.icon size={26} />
                </div>
                <div>
                  <h4 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: '4px' }}>{item.title}</h4>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Auth Content Section */}
      <div className="auth-content-pro">
        <motion.div 
          className="auth-card-clean"
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
        >
          <div style={{ marginBottom: '3rem', textAlign: 'center' }}>
            <div style={{ 
                width: '60px', height: '60px', borderRadius: '20px', background: 'var(--primary)15', 
                color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', 
                margin: '0 auto 1.5rem', border: '1px solid var(--primary)30'
            }}>
                <Sparkles size={30} />
            </div>
            <h3 style={{ fontSize: '2rem', fontWeight: 900, letterSpacing: '-1px', marginBottom: '8px' }}>
                {activeTab === 'student_signup' ? 'Welcome Student' : activeTab === 'admin_login' ? 'Admin Gateway' : 'Sign In'}
            </h3>
            <p style={{ color: 'var(--text-muted)', fontWeight: 500 }}>
                {activeTab === 'student_signup' ? 'Begin your pro preparation journey.' : 'Access your professional dashboard.'}
            </p>
          </div>

          <div className="segment-control-pro">
            <motion.div 
              className="segment-indicator-pro"
              animate={{ 
                left: activeTab === 'student_login' ? '6px' : activeTab === 'student_signup' ? '33.33%' : '66.66%',
                width: 'calc(33.33% - 8px)'
              }}
            />
            <button className={`segment-btn-pro ${activeTab === 'student_login' ? 'active' : ''}`} onClick={() => setActiveTab('student_login')}>Login</button>
            <button className={`segment-btn-pro ${activeTab === 'student_signup' ? 'active' : ''}`} onClick={() => setActiveTab('student_signup')}>Register</button>
            <button className={`segment-btn-pro ${activeTab === 'admin_login' ? 'active' : ''}`} onClick={() => setActiveTab('admin_login')}>Admin</button>
          </div>

          <AnimatePresence mode="wait">
            {error && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                className="error-msg" style={{ marginBottom: '2rem' }}
              >
                <AlertCircle size={18}/> {error}
              </motion.div>
            )}
            {success && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                className="success-msg" style={{ marginBottom: '2rem' }}
              >
                <CheckCircle size={18}/> {success}
              </motion.div>
            )}
          </AnimatePresence>

          <AnimatePresence mode="wait">
            {activeTab === 'student_login' && (
              <motion.form key="login" variants={fader} initial="hidden" animate="visible" exit="exit" custom={1} onSubmit={handleStudentLogin}>
                <div className="input-pro-group">
                  <label className="input-pro-label">Professional Email</label>
                  <div className="input-pro-wrapper">
                      <Mail className="input-pro-icon" size={20} />
                      <input type="email" className="input-pro-field" value={email} onChange={e=>setEmail(e.target.value)} required placeholder="name@domain.com" />
                  </div>
                </div>
                <div className="input-pro-group" style={{ marginBottom: '2.5rem' }}>
                  <label className="input-pro-label">Security Password</label>
                  <div className="input-pro-wrapper">
                      <Lock className="input-pro-icon" size={20} />
                      <input type="password" className="input-pro-field" value={password} onChange={e=>setPassword(e.target.value)} required placeholder="••••••••" />
                  </div>
                </div>
                <button type="submit" disabled={isLoading} className="btn-pro-action">
                  {isLoading ? 'Authenticating...' : 'Sign In Now'} <ArrowRight size={20} />
                </button>
              </motion.form>
            )}

            {activeTab === 'student_signup' && (
              <motion.form key="signup" variants={fader} initial="hidden" animate="visible" exit="exit" custom={1} onSubmit={handleStudentSignup}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <div className="input-pro-group">
                        <label className="input-pro-label">Full Name</label>
                        <div className="input-pro-wrapper">
                            <User className="input-pro-icon" size={18} />
                            <input type="text" className="input-pro-field" value={name} onChange={e=>setName(e.target.value)} required placeholder="John Doe" />
                        </div>
                    </div>
                    <div className="input-pro-group">
                        <label className="input-pro-label">Roll No.</label>
                        <div className="input-pro-wrapper">
                            <Hash className="input-pro-icon" size={18} />
                            <input type="text" className="input-pro-field" value={roll} onChange={e=>setRoll(e.target.value)} required placeholder="1001" />
                        </div>
                    </div>
                </div>
                <div className="input-pro-group">
                  <label className="input-pro-label">Official Email</label>
                  <div className="input-pro-wrapper">
                      <Mail className="input-pro-icon" size={18} />
                      <input type="email" className="input-pro-field" value={email} onChange={e=>setEmail(e.target.value)} required placeholder="user@example.com" />
                  </div>
                </div>
                <div className="input-pro-group">
                  <label className="input-pro-label">Strong Password</label>
                  <div className="input-pro-wrapper">
                      <Lock className="input-pro-icon" size={18} />
                      <input type="password" className="input-pro-field" value={password} onChange={e=>setPassword(e.target.value)} required placeholder="Min. 8 characters" />
                  </div>
                </div>
                <div className="input-pro-group" style={{ marginBottom: '2.5rem' }}>
                  <label className="input-pro-label">Target Examination</label>
                  <div className="input-pro-wrapper">
                      <GraduationCap className="input-pro-icon" size={18} />
                      <select className="input-pro-field" value={examType} onChange={e=>setExamType(e.target.value)} required>
                          <option value="" disabled>-- Choose Exam --</option>
                          <option value="jeemains">JEE Mains</option>
                          <option value="eamcet">EAMCET</option>
                          <option value="police">Police & SI</option>
                      </select>
                  </div>
                </div>
                <button type="submit" disabled={isLoading} className="btn-pro-action">
                  {isLoading ? 'Creating Profile...' : 'Begin Journey'} <Sparkles size={20} />
                </button>
              </motion.form>
            )}

            {activeTab === 'admin_login' && (
              <motion.form key="admin" variants={fader} initial="hidden" animate="visible" exit="exit" custom={1} onSubmit={handleAdminLogin}>
                <div className="input-pro-group">
                  <label className="input-pro-label">Administrator ID</label>
                  <div className="input-pro-wrapper">
                      <ShieldCheck className="input-pro-icon" size={20} />
                      <input type="email" className="input-pro-field" value={email} onChange={e=>setEmail(e.target.value)} required placeholder="admin@domain.com" />
                  </div>
                </div>
                <div className="input-pro-group" style={{ marginBottom: '2.5rem' }}>
                  <label className="input-pro-label">Access Token</label>
                  <div className="input-pro-wrapper">
                      <Lock className="input-pro-icon" size={20} />
                      <input type="password" className="input-pro-field" value={password} onChange={e=>setPassword(e.target.value)} required placeholder="••••••••" />
                  </div>
                </div>
                <button type="submit" disabled={isLoading} className="btn-pro-action" style={{ background: 'linear-gradient(135deg, #334155, #0f172a)' }}>
                  {isLoading ? 'Decrypting...' : 'Secure Access'} <Lock size={20} />
                </button>
              </motion.form>
            )}
          </AnimatePresence>
          
          <div style={{ marginTop: '3rem', textAlign: 'center' }}>
            <button 
                onClick={() => navigate('/')} 
                className="desktop-only"
                style={{ 
                    background: 'transparent', border: 'none', color: 'var(--text-muted)', 
                    fontSize: '0.85rem', cursor: 'pointer', display: 'flex', alignItems: 'center', 
                    gap: '8px', margin: '0 auto', fontWeight: 600
                }}
            >
                <ArrowLeft size={16} /> Back to Homepage
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
