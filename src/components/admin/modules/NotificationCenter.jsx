import { useState } from 'react';
import { Bell } from 'lucide-react';
import { API_BASE_URL } from '../../../config';

export default function NotificationCenter() {
    const [msg, setMsg] = useState('');
    const [type, setType] = useState('announcement');

    const handleSend = async () => {
        if (!msg) return;
        try {
            const res = await fetch(`${API_BASE_URL}/api/admin/notifications`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ message: msg, type })
            });
            if (res.ok) { setMsg(''); alert('Notification Sent!'); }
        } catch(e) {}
    };

    return (
        <div style={{ maxWidth: '600px' }}>
            <div className="glass-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                    <h3 style={{ fontSize: '1.1rem', fontWeight: 600 }}>Broadcast Notifications</h3>
                    <Bell size={20} color="var(--primary)" />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <div className="input-group">
                        <label>Notification Type</label>
                        <div style={{ display: 'flex', gap: '10px' }}>
                            {['announcement', 'alert', 'result'].map(t => (
                                <button 
                                    key={t} 
                                    onClick={()=>setType(t)} 
                                    className="badge" 
                                    style={{ 
                                        flex: 1, padding: '10px', 
                                        background: type === t ? 'var(--primary)40' : 'rgba(255,255,255,0.05)', 
                                        border: '1px solid var(--glass-border)', 
                                        color: 'white', cursor: 'pointer',
                                        textTransform: 'capitalize'
                                    }}
                                >
                                    {t}
                                </button>
                            ))}
                        </div>
                    </div>
                    <div className="input-group">
                        <label>Message Content</label>
                        <textarea rows="5" placeholder="Type your announcement here..." value={msg} onChange={e=>setMsg(e.target.value)} />
                    </div>
                    <button className="btn-primary" onClick={handleSend} style={{ justifyContent: 'center', width: '100%' }}><Bell size={18}/> Send Now</button>
                </div>
            </div>
        </div>
    );
}
