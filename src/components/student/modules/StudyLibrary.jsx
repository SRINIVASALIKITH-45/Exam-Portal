import { useState, useEffect } from 'react';
import { 
    FileText, Video, Book, Search, 
    Download, Play, Lock, Star 
} from 'lucide-react';
import { motion } from 'framer-motion';

const ResourceCard = ({ resource, user }) => {
    const isLocked = !user.is_premium && resource.is_premium;
    const Icon = resource.type === 'video' ? Video : resource.type === 'pdf' ? FileText : Book;
    
    return (
        <div className="glass-card" style={{ opacity: isLocked ? 0.7 : 1, position: 'relative' }}>
            {isLocked && <div style={{ position: 'absolute', top: '10px', right: '10px', color: 'var(--warning)' }}><Lock size={16}/></div>}
            {!isLocked && resource.is_premium && <div style={{ position: 'absolute', top: '10px', right: '10px', color: 'gold' }}><Star size={16} fill="gold"/></div>}

            <div style={{ display: 'flex', gap: '1.5rem' }}>
                <div style={{ width: '60px', height: '60px', background: 'rgba(255,255,255,0.02)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)' }}>
                    <Icon size={28} />
                </div>
                <div style={{ flex: 1 }}>
                    <h4 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '5px' }}>{resource.title}</h4>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>{resource.description || 'Comprehensive study resource for competitive exams.'}</p>
                    
                    <div style={{ display: 'flex', gap: '12px' }}>
                        <button 
                            disabled={isLocked}
                            className="btn-primary" 
                            style={{ height: '36px', padding: '0 15px', fontSize: '0.85rem', width: 'auto', background: isLocked ? 'rgba(255,255,255,0.05)' : 'var(--primary)' }}
                        >
                            {resource.type === 'video' ? <Play size={14}/> : <Download size={14}/>} 
                            {resource.type === 'video' ? 'Watch Now' : 'Download PDF'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default function StudyLibrary({ user }) {
    const [search, setSearch] = useState('');
    const [filter, setFilter] = useState('All');
    
    const materials = [
        { id: 1, title: 'Indian Polity - Complete Notes', type: 'pdf', is_premium: false },
        { id: 2, title: 'Advanced Quantitative Aptitude', type: 'video', is_premium: true },
        { id: 3, title: 'Current Affairs - March 2024', type: 'pdf', is_premium: false },
        { id: 4, title: 'Reasoning Masterclass (Part 1)', type: 'video', is_premium: false },
        { id: 5, title: 'English Grammar Shortcuts', type: 'pdf', is_premium: true },
        { id: 6, title: 'Physics Formula Sheet (JEE)', type: 'pdf', is_premium: true },
    ];

    const filtered = materials.filter(m => 
        (filter === 'All' || m.type === filter.toLowerCase()) &&
        m.title.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="animate-fade-in">
            <header style={{ marginBottom: '3rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                <div>
                   <h2 style={{ fontSize: '2rem', fontWeight: 800 }}>Study Library</h2>
                   <p style={{ color: 'var(--text-muted)' }}>Curated resources to supplement your exam preparation.</p>
                </div>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <div style={{ position: 'relative', width: '300px' }}>
                        <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                        <input 
                            type="text" 
                            placeholder="Search resources..." 
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            style={{ width: '100%', padding: '12px 12px 12px 40px', background: 'rgba(255,255,255,0.02)', border: '1px solid var(--glass-border)', borderRadius: '12px', color: 'white' }}
                        />
                    </div>
                </div>
            </header>

            <div style={{ display: 'flex', gap: '10px', marginBottom: '2.5rem' }}>
                 {['All', 'PDF', 'Video', 'Note'].map(f => (
                     <button 
                        key={f} 
                        onClick={() => setFilter(f)}
                        className={`badge ${filter === f ? 'active' : ''}`}
                        style={{ padding: '8px 16px', cursor: 'pointer', background: filter === f ? 'var(--primary)' : 'rgba(255,255,255,0.02)', border: '1px solid var(--glass-border)' }}
                    >
                         {f}
                     </button>
                 ))}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '1.5rem' }}>
                {filtered.map(m => (
                    <ResourceCard key={m.id} resource={m} user={user} />
                ))}
            </div>
        </div>
    );
}
