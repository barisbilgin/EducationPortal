import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { Plus, Trash2, Edit2, BookOpen, X } from 'lucide-react';

const Lessons = () => {
    const [subjects, setSubjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        code: '',
    });

    useEffect(() => {
        fetchSubjects();
    }, []);

    const fetchSubjects = async () => {
        try {
            const data = await api.get('/subjects');
            setSubjects(data);
        } catch (error) {
            console.error('Failed to fetch subjects', error);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/subjects', formData);
            setShowModal(false);
            fetchSubjects();
            setFormData({ name: '', code: '' });
        } catch (error) {
            alert('Failed to create lesson. ' + error.message);
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold text-white">Lessons & Subjects</h1>
                    <p className="text-gray-400">Manage curriculum and courses</p>
                </div>
                <button
                    onClick={() => setShowModal(true)}
                    className="btn btn-primary"
                >
                    <Plus size={20} />
                    <span>Add Lesson</span>
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {subjects.map((subject) => (
                    <div key={subject.id} className="glass-panel p-6 hover:bg-white/5 transition-all group flex flex-col items-center text-center">
                        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-white mb-4 shadow-lg shadow-purple-500/20">
                            <BookOpen size={32} />
                        </div>

                        <h3 className="text-lg font-bold text-white mb-1">{subject.name}</h3>
                        <p className="text-sm text-gray-400 mb-4">{subject.code || 'No Code'}</p>

                        <div className="flex gap-2 w-full mt-auto">
                            <button className="flex-1 btn btn-ghost text-xs py-2 justify-center">View</button>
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

                        <h2 className="text-2xl font-bold text-white mb-6">Add New Lesson</h2>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm text-gray-400 mb-1">Subject Name</label>
                                <input
                                    className="w-full bg-gray-800 border border-gray-700 rounded p-2 text-white focus:border-indigo-500 outline-none"
                                    value={formData.name}
                                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                                    required
                                    placeholder="e.g. Advanced Mathematics"
                                />
                            </div>
                            <div>
                                <label className="block text-sm text-gray-400 mb-1">Subject Code</label>
                                <input
                                    className="w-full bg-gray-800 border border-gray-700 rounded p-2 text-white focus:border-indigo-500 outline-none"
                                    value={formData.code}
                                    onChange={e => setFormData({ ...formData, code: e.target.value })}
                                    placeholder="e.g. MATH101"
                                />
                            </div>

                            <button type="submit" className="w-full btn btn-primary mt-4 justify-center">
                                Create Lesson
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Lessons;
