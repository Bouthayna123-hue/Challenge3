import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { UserCircle2, Wrench, ShieldCheck } from 'lucide-react';

const Login = () => {
    const { login, user, users } = useAppContext();
    const navigate = useNavigate();

    useEffect(() => {
        if (user) {
            if (user.role === 'admin') navigate('/admin');
            else navigate('/technician');
        }
    }, [user, navigate]);

    return (
        <div className="min-h-[80vh] flex flex-col items-center justify-center p-4">
            <div className="w-full max-w-md space-y-8 text-center mb-8">
                <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl text-primary">Intervention Manager</h1>
                <p className="text-muted-foreground">Select your role to continue to the dashboard.</p>
            </div>

            <div className="grid gap-6 w-full max-w-md">
                {users.map((u) => (
                    <button
                        key={u.id}
                        onClick={() => login(u.id)}
                        className="group relative flex items-center gap-4 p-6 bg-card hover:bg-accent/50 border border-border rounded-xl shadow-sm hover:shadow-md transition-all duration-200 text-left"
                    >
                        <div className={`p-4 rounded-full ${u.role === 'admin' ? 'bg-blue-100 text-blue-600' : 'bg-emerald-100 text-emerald-600'}`}>
                            {u.role === 'admin' ? <ShieldCheck size={24} /> : <Wrench size={24} />}
                        </div>
                        <div>
                            <h3 className="text-lg font-semibold">{u.name}</h3>
                            <p className="text-sm text-muted-foreground capitalize">{u.role}</p>
                        </div>
                        <div className="absolute right-6 opacity-0 group-hover:opacity-100 transition-opacity">
                            <UserCircle2 className="text-primary" />
                        </div>
                    </button>
                ))}
            </div>
        </div>
    );
};

export default Login;
