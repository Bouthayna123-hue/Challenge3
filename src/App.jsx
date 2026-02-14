import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useAppContext } from './context/AppContext';
import Login from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';
import TechnicianDashboard from './pages/TechnicianDashboard';
import { LogOut } from 'lucide-react';

const PrivateRoute = ({ children, allowedRole }) => {
    const { user } = useAppContext();
    if (!user) return <Navigate to="/" />;
    if (allowedRole && user.role !== allowedRole) return <Navigate to="/" />;
    return children;
};

const Header = () => {
    const { user, logout } = useAppContext();
    if (!user) return null;

    return (
        <header className="bg-white border-b border-border shadow-sm p-4 flex justify-between items-center sticky top-0 z-10">
            <div>
                <h1 className="text-xl font-bold text-primary">TechManager</h1>
                <p className="text-sm text-muted-foreground">Welcome, {user.name} ({user.role})</p>
            </div>
            <button
                onClick={logout}
                className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-destructive hover:bg-destructive/10 rounded-md transition-colors"
            >
                <LogOut size={16} />
                Logout
            </button>
        </header>
    );
};

function App() {
    return (
        <Router>
            <div className="min-h-screen bg-muted/30 font-sans text-foreground">
                <Header />
                <main className="p-4 md:p-8 max-w-7xl mx-auto">
                    <Routes>
                        <Route path="/" element={<Login />} />
                        <Route
                            path="/admin"
                            element={
                                <PrivateRoute allowedRole="admin">
                                    <AdminDashboard />
                                </PrivateRoute>
                            }
                        />
                        <Route
                            path="/technician"
                            element={
                                <PrivateRoute allowedRole="technician">
                                    <TechnicianDashboard />
                                </PrivateRoute>
                            }
                        />
                    </Routes>
                </main>
            </div>
        </Router>
    );
}

export default App;
