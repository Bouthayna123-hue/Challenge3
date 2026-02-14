import React, { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

const MOCK_USERS = [
    { id: 'admin1', name: 'Admin User', role: 'admin' },
    { id: 'tech1', name: 'Alice', role: 'technician' },
    { id: 'tech2', name: 'Bob', role: 'technician' },
];
//Mock interventions, I didn't have time to create a database.
const MOCK_INTERVENTIONS = [
    {
        id: 1,
        title: 'Fix Printer on 2nd Floor',
        description: 'Paper jam and low toner.',
        location: 'Office 202',
        assignedTo: 'tech1',
        status: 'To Do',
        createdAt: new Date().toISOString(),
    },
    {
        id: 2,
        title: 'Network Switch Config',
        description: 'VLAN setup for new department.',
        location: 'Server Room',
        assignedTo: 'tech2',
        status: 'In Progress',
        createdAt: new Date(Date.now() - 86400000).toISOString(),
    },
    {
        id: 3,
        title: 'Replace Monitor',
        description: 'Screen flickering.',
        location: 'Reception',
        assignedTo: 'tech1',
        status: 'Done',
        createdAt: new Date(Date.now() - 172800000).toISOString(),
    },
];

export const AppProvider = ({ children }) => {
    const [user, setUser] = useState(null); // Current logged in user
    const [interventions, setInterventions] = useState(() => {
        const saved = localStorage.getItem('interventions');
        return saved ? JSON.parse(saved) : MOCK_INTERVENTIONS;
    });

    useEffect(() => {
        localStorage.setItem('interventions', JSON.stringify(interventions));
    }, [interventions]);

    const login = (userId) => {
        const foundUser = MOCK_USERS.find(u => u.id === userId);
        if (foundUser) setUser(foundUser);
    };

    const logout = () => setUser(null);

    const addIntervention = (intervention) => {
        const newIntervention = {
            ...intervention,
            id: Date.now(),
            createdAt: new Date().toISOString(),
            status: 'To Do',
        };
        setInterventions([newIntervention, ...interventions]);
    };

    const updateInterventionStatus = (id, newStatus) => {
        setInterventions(prev => prev.map(item =>
            item.id === id ? { ...item, status: newStatus } : item
        ));
    };

    return (
        <AppContext.Provider value={{
            user,
            users: MOCK_USERS,
            interventions,
            login,
            logout,
            addIntervention,
            updateInterventionStatus
        }}>
            {children}
        </AppContext.Provider>
    );
};

export const useAppContext = () => useContext(AppContext);
