import React from 'react';
import { useAppContext } from '../context/AppContext';
import { MapPin, Calendar, CheckCircle2, ArrowRightCircle, Circle, PlayCircle } from 'lucide-react';

const TechnicianDashboard = () => {
    const { user, interventions, updateInterventionStatus } = useAppContext();

    const myInterventions = interventions.filter(i => i.assignedTo === user.id);

    // Sort: To Do -> In Progress -> Done, You can view it in the interface too.
    const sortedInterventions = [...myInterventions].sort((a, b) => {
        const statusOrder = { 'To Do': 0, 'In Progress': 1, 'Done': 2 };
        return statusOrder[a.status] - statusOrder[b.status] || new Date(b.createdAt) - new Date(a.createdAt);
    });

    const handleStatusChange = (id, currentStatus) => {
        if (currentStatus === 'To Do') updateInterventionStatus(id, 'In Progress');
        else if (currentStatus === 'In Progress') updateInterventionStatus(id, 'Done');
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'To Do': return 'bg-gray-100 border-gray-200';
            case 'In Progress': return 'bg-blue-50 border-blue-200';
            case 'Done': return 'bg-green-50 border-green-200 opacity-75';
            default: return 'bg-card';
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold tracking-tight">My Interventions</h1>
                <div className="text-sm text-muted-foreground">
                    {myInterventions.filter(i => i.status !== 'Done').length} active tasks
                </div>
            </div>

            <div className="grid gap-6">
                {sortedInterventions.map(item => (
                    <div
                        key={item.id}
                        className={`relative p-6 rounded-xl border transition-all ${getStatusColor(item.status)}`}
                    >
                        <div className="flex flex-col md:flex-row gap-4 justify-between">
                            <div className="space-y-2 flex-1">
                                <div className="flex items-center gap-3">
                                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border
                    ${item.status === 'To Do' ? 'bg-gray-200 text-gray-700 border-gray-300' :
                                            item.status === 'In Progress' ? 'bg-blue-100 text-blue-700 border-blue-200' :
                                                'bg-green-100 text-green-700 border-green-200'}`}>
                                        {item.status}
                                    </span>
                                    <span className="text-xs text-muted-foreground flex items-center gap-1">
                                        <Calendar size={12} />
                                        {new Date(item.createdAt).toLocaleDateString()}
                                    </span>
                                </div>
                                <h3 className="text-xl font-bold">{item.title}</h3>
                                <p className="text-muted-foreground">{item.description}</p>

                                <div className="flex items-center gap-2 text-sm font-medium pt-2">
                                    <MapPin size={16} className="text-primary" />
                                    {item.location || 'No location specified'}
                                </div>
                            </div>

                            <div className="flex items-center justify-end md:w-48">
                                {item.status === 'To Do' && (
                                    <button
                                        onClick={() => handleStatusChange(item.id, item.status)}
                                        className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-sm font-medium w-full justify-center"
                                    >
                                        <PlayCircle size={18} />
                                        Start
                                    </button>
                                )}
                                {item.status === 'In Progress' && (
                                    <button
                                        onClick={() => handleStatusChange(item.id, item.status)}
                                        className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors shadow-sm font-medium w-full justify-center"
                                    >
                                        <CheckCircle2 size={18} />
                                        Complete
                                    </button>
                                )}
                                {item.status === 'Done' && (
                                    <div className="flex items-center gap-2 text-green-600 font-medium px-4 py-2">
                                        <CheckCircle2 size={24} />
                                        <span>Completed</span>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
                {sortedInterventions.length === 0 && (
                    <div className="text-center py-20 bg-card rounded-xl border border-dashed border-gray-300 text-muted-foreground">
                        <p>No interventions assigned to you yet.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default TechnicianDashboard;
