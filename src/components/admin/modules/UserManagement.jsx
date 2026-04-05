import { useState } from 'react';
import { Search, Filter, CheckCircle, XCircle, Edit, Trash2, UserPlus, X } from 'lucide-react';

export default function UserManagement({ data, toggleUserBlock, onViewProfile, onAddUser, onUpdateUser, onDeleteUser }) {
    const [search, setSearch] = useState('');
    const [showModal, setShowModal] = useState(false);
    const [editingUser, setEditingUser] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        roll_number: '',
        email: '',
        password: '',
        exam_type: 'EAMCET',
        is_premium: false
    });

    const filtered = data.filter(u => 
        (u.name?.toLowerCase().includes(search.toLowerCase())) || 
        (u.roll_number?.toLowerCase().includes(search.toLowerCase()))
    );

    const openModal = (user = null) => {
        if (user) {
            setEditingUser(user);
            setFormData({
                name: user.name,
                roll_number: user.roll_number,
                email: user.email,
                password: '', // Don't show existing password
                exam_type: user.exam_type,
                is_premium: !!user.is_premium
            });
        } else {
            setEditingUser(null);
            setFormData({
                name: '',
                roll_number: '',
                email: '',
                password: '',
                exam_type: 'EAMCET',
                is_premium: false
            });
        }
        setShowModal(true);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (editingUser) {
            onUpdateUser(editingUser.id, formData);
        } else {
            onAddUser(formData);
        }
        setShowModal(false);
    };

    const handleDelete = (id, name) => {
        if (window.confirm(`Are you sure you want to delete student "${name}"?`)) {
            onDeleteUser(id);
        }
    };

    return (
        <div className="glass-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 600 }}>Student Management</h3>
                <button 
                    onClick={() => openModal()}
                    className="btn-primary" 
                    style={{ padding: '8px 16px', display: 'flex', alignItems: 'center', gap: '8px', width: 'auto' }}
                >
                    <UserPlus size={18} /> Add Student
                </button>
            </div>
            
            <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
                <div style={{ position: 'relative', flex: 1 }}>
                    <Search style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} size={18} />
                    <input style={{ paddingLeft: '40px' }} placeholder="Search students by name or roll number..." value={search} onChange={e=>setSearch(e.target.value)} />
                </div>
                <button className="glass-card" style={{ padding: '10px 16px', display: 'flex', alignItems: 'center', gap: '8px', border: '1px solid var(--glass-border)', cursor: 'pointer' }}>
                    <Filter size={18}/> Filter
                </button>
            </div>

            <div style={{ overflowX: 'auto' }}>
                <table>
                    <thead>
                        <tr><th>Student</th><th>Roll Number</th><th>Exam</th><th>Status</th><th style={{textAlign: 'right'}}>Actions</th></tr>
                    </thead>
                    <tbody>
                        {filtered.map(u => (
                            <tr key={u.id}>
                                <td>
                                    <div 
                                        style={{ fontWeight: 600, cursor: 'pointer', color: 'var(--primary)' }} 
                                        onClick={() => onViewProfile(u.id)}
                                    >
                                        {u.name} {u.is_premium && <span style={{ fontSize: '0.7rem', background: 'var(--accent)', color: 'black', padding: '2px 6px', borderRadius: '4px', marginLeft: '4px' }}>PRO</span>}
                                    </div>
                                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{u.email}</div>
                                </td>
                                <td>{u.roll_number}</td>
                                <td><span className="badge" style={{ background: 'rgba(255,255,255,0.05)' }}>{u.exam_type}</span></td>
                                <td>
                                    {u.is_blocked ? 
                                        <span style={{ color: 'var(--error)', display: 'flex', alignItems: 'center', gap: '4px' }}><XCircle size={14}/> Blocked</span> : 
                                        <span style={{ color: 'var(--success)', display: 'flex', alignItems: 'center', gap: '4px' }}><CheckCircle size={14}/> Active</span>
                                    }
                                </td>
                                <td style={{ textAlign: 'right' }}>
                                    <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
                                        <button 
                                            onClick={() => toggleUserBlock(u.id, u.is_blocked)} 
                                            title={u.is_blocked ? 'Unblock' : 'Block'}
                                            style={{ background: 'transparent', border: '1px solid var(--glass-border)', color: u.is_blocked ? 'var(--success)' : 'var(--error)', padding: '6px', borderRadius: '8px', cursor: 'pointer' }}
                                        >
                                            {u.is_blocked ? <CheckCircle size={16}/> : <XCircle size={16}/>}
                                        </button>
                                        <button 
                                            onClick={() => openModal(u)} 
                                            title="Edit"
                                            style={{ background: 'transparent', border: '1px solid var(--glass-border)', color: 'var(--text-main)', padding: '6px', borderRadius: '8px', cursor: 'pointer' }}
                                        >
                                            <Edit size={16}/>
                                        </button>
                                        <button 
                                            onClick={() => handleDelete(u.id, u.name)} 
                                            title="Delete"
                                            style={{ background: 'transparent', border: '1px solid var(--glass-border)', color: 'var(--error)', padding: '6px', borderRadius: '8px', cursor: 'pointer' }}
                                        >
                                            <Trash2 size={16}/>
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Modal */}
            {showModal && (
                <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(8px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '20px' }}>
                    <div className="glass-card" style={{ width: '100%', maxWidth: '500px', padding: '2rem', border: '1px solid var(--glass-border)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                            <h3 style={{ fontSize: '1.25rem', fontWeight: 700 }}>{editingUser ? 'Edit Student' : 'Add New Student'}</h3>
                            <button onClick={() => setShowModal(false)} style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}><X/></button>
                        </div>

                        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>Full Name</label>
                                <input required value={formData.name} onChange={e=>setFormData({...formData, name: e.target.value})} placeholder="John Doe" />
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>Roll Number</label>
                                    <input required value={formData.roll_number} onChange={e=>setFormData({...formData, roll_number: e.target.value})} placeholder="21XX01" />
                                </div>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>Exam TYPE</label>
                                    <select value={formData.exam_type} onChange={e=>setFormData({...formData, exam_type: e.target.value})} style={{ width: '100%', padding: '12px', borderRadius: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)', color: 'white' }}>
                                        <option value="EAMCET">EAMCET</option>
                                        <option value="JEE Mains">JEE Mains</option>
                                        <option value="Police">Police</option>
                                    </select>
                                </div>
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>Email Address</label>
                                <input required type="email" value={formData.email} onChange={e=>setFormData({...formData, email: e.target.value})} placeholder="john@example.com" />
                            </div>
                            {!editingUser && (
                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>Password</label>
                                    <input required type="password" value={formData.password} onChange={e=>setFormData({...formData, password: e.target.value})} placeholder="••••••••" />
                                </div>
                            )}
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }} onClick={() => setFormData({...formData, is_premium: !formData.is_premium})}>
                                <div style={{ width: '20px', height: '20px', border: '2px solid var(--primary)', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: formData.is_premium ? 'var(--primary)' : 'transparent' }}>
                                    {formData.is_premium && <CheckCircle size={14} color="black" />}
                                </div>
                                <span>Premium Subscription User</span>
                            </div>

                            <button type="submit" className="btn-primary" style={{ marginTop: '1rem' }}>
                                {editingUser ? 'Update Student' : 'Create Student'}
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
