import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Bell, Info, AlertCircle, CheckCircle, Clock } from 'lucide-react';
import { API_BASE_URL } from '../../../config';

export default function NotificationCenter({ user }) {
    const [notifications, setNotifications] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchNotifications();
    }, []);

    const fetchNotifications = async () => {
        setLoading(true);
        try {
            const res = await fetch(`${API_BASE_URL}/api/notifications`);
            const data = await res.json();
            if (data.success) {
                setNotifications(data.data);
            }
        } catch (err) {
            console.error(err);
        }
        setLoading(false);
    };

    const getIcon = (type) => {
        switch (type) {
            case 'alert': return <AlertCircle size={20} color="var(--error)" />;
            case 'result': return <CheckCircle size={20} color="var(--success)" />;
            case 'announcement': return <Info size={20} color="var(--info)" />;
            default: return <Bell size={20} color="var(--primary)" />;
        }
    };

    return (
        <div className="animate-fade-in">
            <header style={{ marginBottom: '3rem' }}>
                <h2 style={{ fontSize: '2rem', fontWeight: 800 }}>Notification Center</h2>
                <p style={{ color: 'var(--text-muted)' }}>Stay updated with the latest exam alerts, results, and platform announcements.</p>
            </header>

            {loading ? (
                <div className="loading-mini">Syncing with server...</div>
            ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {notifications.length > 0 ? (
                        notifications.map((note) => (
                            <motion.div 
                                key={note.id} 
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="glass-card" 
                                style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}
                            >
                                <div style={{ padding: '0.75rem', background: 'rgba(255,255,255,0.02)', borderRadius: '12px' }}>
                                    {getIcon(note.type)}
                                </div>
                                <div style={{ flex: 1 }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                                        <span style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-muted)' }}>{note.type}</span>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                                            <Clock size={12} /> {new Date(note.created_at).toLocaleDateString()}
                                        </div>
                                    </div>
                                    <p style={{ fontSize: '1rem', lineHeight: 1.5 }}>{note.message}</p>
                                </div>
                            </motion.div>
                        ))
                    ) : (
                        <div className="glass-card" style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-muted)' }}>
                            <Bell size={48} style={{ marginBottom: '1rem', opacity: 0.2 }} />
                            <p>No new notifications at the moment.</p>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
