import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { Plus, Search, Trash2, Edit2, Mail, Hash, X } from 'lucide-react';

const Students = () => {
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        password: '',
    });

    useEffect(() => {
        fetchStudents();
    }, []);

    const fetchStudents = async () => {
        try {
            const data = await api.get('/students');
            setStudents(data);
        } catch (error) {
            console.error('Failed to fetch students', error);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            // Register logic similar to teachers
            await api.post('/auth/register', {
                email: formData.email,
                password: formData.password,
                role: 'Student'
            });

            await api.post('/students', {
                firstName: formData.firstName,
                lastName: formData.lastName,
            });

            setShowModal(false);
            fetchStudents();
            setFormData({ firstName: '', lastName: '', email: '', password: '' });
        } catch (error) {
            alert('Failed to create student. ' + error.message);
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold text-white">Students</h1>
                    <p className="text-gray-400">Manage your student body</p>
                </div>
                <button
                    onClick={() => setShowModal(true)}
                    className="btn btn-primary"
                >
                    <Plus size={20} />
                    <span>Add Student</span>
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {students.map((student) => (
                    <div key={student.id} className="glass-panel p-6 hover:bg-white/5 transition-all group border-l-4 border-l-pink-500">
                        <div className="flex justify-between items-start mb-4">
                            <div className="w-12 h-12 rounded-full bg-pink-500/20 text-pink-400 flex items-center justify-center font-bold text-xl">
                                {student.firstName?.[0]}{student.lastName?.[0]}
                            </div>
                            <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                <button className="p-2 hover:text-indigo-400 transition-colors"><Edit2 size={16} /></button>
                                <button className="p-2 hover:text-red-400 transition-colors"><Trash2 size={16} /></button>
                            </div>
                        </div>

                        <h3 className="text-xl font-bold text-white mb-1">{student.firstName} {student.lastName}</h3>
                        <div className="space-y-2 text-sm text-gray-400">
                            <div className="flex items-center gap-2">
                                <Mail size={14} />
                                <span>{student.user?.email || 'No email linked'}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Hash size={14} />
                                <span>ID: {student.id}</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {showModal && (
                <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
                    <div className="glass-panel w-full max-w-md p-6 relative animate-fade-in">
                        <button
                            onClick={() => setShowModal(false)}
                            className="absolute top-4 right-4 text-gray-400 hover:text-white"
                        >
                            <X size={24} />
                        </button>

                        <h2 className="text-2xl font-bold text-white mb-6">Add New Student</h2>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-2 gap-6">
                                <div>
                                    <label className="label">
                                        <span className="label-text text-gray-400">First Name</span>
                                    </label>
                                    <input
                                        className="input input-bordered w-full bg-gray-800 text-white"
                                        value={formData.firstName}
                                        onChange={e => setFormData({ ...formData, firstName: e.target.value })}
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="label">
                                        <span className="label-text text-gray-400">Last Name</span>
                                    </label>
                                    <input
                                        className="input input-bordered w-full bg-gray-800 text-white"
                                        value={formData.lastName}
                                        onChange={e => setFormData({ ...formData, lastName: e.target.value })}
                                        required
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="label">
                                    <span className="label-text text-gray-400">Email</span>
                                </label>
                                <input
                                    type="email"
                                    className="input input-bordered w-full bg-gray-800 text-white"
                                    value={formData.email}
                                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                                    required
                                />
                            </div>
                            <div>
                                <label className="label">
                                    <span className="label-text text-gray-400">Temporary Password</span>
                                </label>
                                <input
                                    type="password"
                                    className="input input-bordered w-full bg-gray-800 text-white"
                                    value={formData.password}
                                    onChange={e => setFormData({ ...formData, password: e.target.value })}
                                    required
                                />
                            </div>

                            <button type="submit" className="w-full btn btn-primary mt-4 justify-center">
                                Create Student
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Students;
