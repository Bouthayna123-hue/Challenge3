import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { Plus, CheckCircle2, Circle, Clock, MapPin, User } from 'lucide-react';

const AdminDashboard = () => {
    const { interventions, users, addIntervention } = useAppContext();
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        location: '',
        assignedTo: users.find(u => u.role === 'technician')?.id || '',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.title || !formData.assignedTo) return;
        addIntervention(formData);
        setFormData({ ...formData, title: '', description: '', location: '' });
    };

    const getStatusIcon = (status) => {
        switch (status) {
            case 'Done': return <CheckCircle2 className="text-green-500" />;
            case 'In Progress': return <Clock className="text-blue-500" />;
            default: return <Circle className="text-gray-400" />;
        }
    };

    return (
        <div className="space-y-8">
            <div className="bg-card border border-border rounded-xl shadow-sm p-6">
                <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                    <Plus className="w-5 h-5 text-primary" />
                    Create New Intervention
                </h2>
                <form onSubmit={handleSubmit} className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Title</label>
                        <input
                            type="text"
                            className="w-full p-2 rounded-md border border-input bg-background"
                            placeholder="e.g. Fix Printer"
                            value={formData.title}
                            onChange={e => setFormData({ ...formData, title: e.target.value })}
                            required
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Assign To</label>
                        <select
                            className="w-full p-2 rounded-md border border-input bg-background"
                            value={formData.assignedTo}
                            onChange={e => setFormData({ ...formData, assignedTo: e.target.value })}
                        >
                            {users.filter(u => u.role === 'technician').map(u => (
                                <option key={u.id} value={u.id}>{u.name}</option>
                            ))}
                        </select>
                    </div>
                    <div className="space-y-2 md:col-span-2">
                        <label className="text-sm font-medium">Description</label>
                        <textarea
                            className="w-full p-2 rounded-md border border-input bg-background"
                            placeholder="Describe the issue..."
                            rows={3}
                            value={formData.description}
                            onChange={e => setFormData({ ...formData, description: e.target.value })}
                        />
                    </div>
                    <div className="space-y-2 md:col-span-2">
                        <label className="text-sm font-medium">Location</label>
                        <input
                            type="text"
                            className="w-full p-2 rounded-md border border-input bg-background"
                            placeholder="e.g. Room 101"
                            value={formData.location}
                            onChange={e => setFormData({ ...formData, location: e.target.value })}
                        />
                    </div>
                    <div className="md:col-span-2 flex justify-end">
                        <button type="submit" className="bg-primary text-primary-foreground hover:bg-primary/90 px-4 py-2 rounded-md font-medium transition-colors">
                            Create Intervention
                        </button>
                    </div>
                </form>
            </div>

            <div className="space-y-4">
                <h2 className="text-2xl font-bold tracking-tight">All Interventions</h2>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {interventions.map(item => {
                        const tech = users.find(u => u.id === item.assignedTo);
                        return (
                            <div key={item.id} className="bg-card border border-border rounded-xl shadow-sm p-5 hover:shadow-md transition-shadow">
                                <div className="flex justify-between items-start mb-2">
                                    <h3 className="font-semibold text-lg">{item.title}</h3>
                                    {getStatusIcon(item.status)}
                                </div>
                                <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{item.description}</p>
                                <div className="space-y-2 text-sm">
                                    <div className="flex items-center gap-2 text-muted-foreground">
                                        <MapPin size={16} />
                                        <span>{item.location || 'No location'}</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-muted-foreground">
                                        <User size={16} />
                                        <span>Assigned to: <span className="font-medium text-foreground">{tech?.name || 'Unknown'}</span></span>
                                    </div>
                                    <div className="flex items-center gap-2 pt-2 mt-2 border-t border-border">
                                        <span className={`px-2 py-1 rounded-full text-xs font-medium 
                      ${item.status === 'Done' ? 'bg-green-100 text-green-700' :
                                                item.status === 'In Progress' ? 'bg-blue-100 text-blue-700' :
                                                    'bg-gray-100 text-gray-700'}`}>
                                            {item.status}
                                        </span>
                                        <span className="ml-auto text-xs text-muted-foreground">
                                            {new Date(item.createdAt).toLocaleDateString()}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                    {interventions.length === 0 && (
                        <p className="text-muted-foreground col-span-full text-center py-10">No interventions found.</p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
